package com.qlms.api.security;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.qlms.api.repository.UserRepository;
import com.qlms.api.utils.JwtUtil;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    private static final List<String> PUBLIC_PATHS = List.of(
        "/api/auth/signup",
        "/api/auth/login",
        "/api/auth/resend-reset-email",
        "/api/auth/reset-password"
    );

    private static final List<String> ALLOWED_PATHS_FOR_UNAPPROVED = List.of(
        "/api/user/profile",
        "/api/auth/signup",
        "/api/auth/login",
        "/api/auth/resend-reset-email",
        "/api/auth/reset-password"
    );

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String path = request.getRequestURI();

        if (isPathAllowed(path, PUBLIC_PATHS)) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = extractTokenFromCookies(request);

        if (token == null || !jwtUtil.isTokenValid(token)) {
            sendJsonError(response, HttpServletResponse.SC_UNAUTHORIZED, "Invalid or missing token");
            return;
        }

        String email = jwtUtil.extractEmail(token);
        var user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            sendJsonError(response, HttpServletResponse.SC_UNAUTHORIZED, "User not found");
            return;
        }

        boolean isUnapprovedOrDisabled = !user.isApproved() || !user.isEnabled();

        if (isUnapprovedOrDisabled && !isPathAllowed(path, ALLOWED_PATHS_FOR_UNAPPROVED)) {
            sendJsonError(response, HttpServletResponse.SC_FORBIDDEN, "User is not approved or not enabled");
            return;
        }

        // Set authentication if not already set
        if (SecurityContextHolder.getContext().getAuthentication() == null) {
            var authorities = List.of(
                new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
            );

            var auth = new UsernamePasswordAuthenticationToken(user, null, authorities);
            auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            SecurityContextHolder.getContext().setAuthentication(auth);
        }

        filterChain.doFilter(request, response);
    }

    private boolean isPathAllowed(String path, List<String> allowedPaths) {
        return allowedPaths.stream().anyMatch(path::startsWith);
    }

    private String extractTokenFromCookies(HttpServletRequest request) {
        if (request.getCookies() == null) return null;

        for (Cookie cookie : request.getCookies()) {
            if ("accessToken".equals(cookie.getName())) {
                return cookie.getValue();
            }
        }
        return null;
    }

    private void sendJsonError(HttpServletResponse response, int status, String message) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        String json = String.format("{\"error\": \"%s\"}", message);
        response.getWriter().write(json);
        response.getWriter().flush();
    }
}
