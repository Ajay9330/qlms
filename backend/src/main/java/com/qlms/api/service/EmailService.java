package com.qlms.api.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import com.qlms.api.model.PasswordResetToken;
import com.qlms.api.model.User;
import com.qlms.api.repository.PasswordResetTokenRepository;
import com.qlms.api.repository.UserRepository;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import jakarta.transaction.Transactional;

@Service
public class EmailService {

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JavaMailSender javaMailSender;

    @Value("${spring.mail.username}")
    private String senderMail;

    @Value("${frontend.url}")
    private String frontendURL;

    public void sendSimpleEmail(String to, String subject, String text) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(senderMail); // Set your sender email
            message.setTo(to);
            message.setSubject(subject);
            message.setText(text);
            javaMailSender.send(message);
            System.out.println("Simple email sent successfully to: " + to);
        } catch (MailException e) {
            System.err.println("Error sending simple email to " + to + ": " + e.getMessage());
        }
    }

    public void sendHtmlEmail(String to, String subject, String htmlContent) {
        try {
            MimeMessage message = javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8"); // true for multipart message
            helper.setFrom(senderMail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            javaMailSender.send(message);
            System.out.println("HTML email sent successfully to: " + to);
        } catch (MessagingException e) {
            System.err.println("Error sending HTML email to " + to + ": " + e.getMessage());
        }
    }

    @Transactional
    public void sendPasswordResetEmail(String to) {
    
        User user = userRepository.findByEmail(to)
                .orElseThrow(() -> new RuntimeException("User not found"));
    
        // Efficiently delete any existing token for this user
        tokenRepository.deleteByUser(user);
        tokenRepository.flush(); 
    
        PasswordResetToken token = new PasswordResetToken();
        token.setToken(UUID.randomUUID().toString());
        token.setUser(user);
        token.setExpiryDate(LocalDateTime.now().plusHours(24));
        tokenRepository.save(token);
    
        String subject = "Welcome to QLMS - Set Your Password";
        String htmlContent = """
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                        <h1 style="color: #2c3e50;">Welcome to QLMS!</h1>
                        <p style="color: #34495e;">Hey there,</p>
                        <p style="color: #34495e;">Please click the button below to set your password:</p>
                        <div style="text-align: center; margin: 30px 0;">
                            <a href="%s/reset-password?token=%s"
                               style="background-color: #3498db;
                                      color: white;
                                      padding: 12px 24px;
                                      text-decoration: none;
                                      border-radius: 4px;
                                      display: inline-block;">
                                Set Your Password
                            </a>
                        </div>
                        <p style="color: #7f8c8d; font-size: 0.9em;">
                            If you didn't request this, please ignore this email.
                            This link will expire in 24 hours.
                        </p>
                    </div>
                """.formatted(frontendURL, token.getToken());
    
        sendHtmlEmail(to, subject, htmlContent);
    }
}