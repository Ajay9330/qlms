package com.qlms.api.utils;

import java.security.Key;
import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.qlms.api.model.User;
import com.qlms.api.repository.UserRepository;

import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.Cookie;

@Component
public class JwtUtil {

    @Value("${spring.jwt.secret}")
    private String jwtSecret;

    @Value("${spring.jwt.access-token-expiration-ms}")
    private Long accessTokenExpiration;

    @Value("${spring.jwt.refresh-token-expiration-ms}")
    private Long refreshTokenExpiration;

    private Key key;

    @Autowired
    private UserRepository userRepo;

    @PostConstruct
    public void init() {
        key = Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public String generateAccessToken(User user) {
        return Jwts.builder()
                .setSubject(user.getEmail())
                .claim("role", user.getRole().name())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + accessTokenExpiration))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public String generateRefreshToken(User user) {
        return Jwts.builder()
                .setSubject(user.getEmail())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + refreshTokenExpiration))
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }

    public String extractEmail(String token) {
        return Jwts.parserBuilder().setSigningKey(key).build()
                .parseClaimsJws(token).getBody().getSubject();
    }

    public boolean isTokenValid(String token) {
        try {
            Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    public String getTokenFromRequest(HttpServletRequest request, String query) {
        String token = null;
        for (Cookie cookie : request.getCookies()) {
            if (cookie.getName().equals(query)) {
                token = cookie.getValue();
                break;
            }
        }

        if (token == null || !this.isTokenValid(token)) {
            return "Invalid or missing " + query.toLowerCase();
        }
        
        return token;
    }

    public String getAccessTokenFromRequest(HttpServletRequest request) {
        return this.getTokenFromRequest(request, "accessToken");
    }

    public String getRefreshTokenFromRequest(HttpServletRequest request) {
        return this.getTokenFromRequest(request, "refreshToken");
    }

    public User getUserFromRequest(HttpServletRequest request) {
        
        String token = this.getAccessTokenFromRequest(request);
        String email = this.extractEmail(token);

        User user = userRepo.findByEmail(email).orElseThrow(
            () -> new RuntimeException("User doesn't exist")
        );

        return user;
    }
}
