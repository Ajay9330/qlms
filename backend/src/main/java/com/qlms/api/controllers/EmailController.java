package com.qlms.api.controllers;


import com.qlms.api.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class EmailController {

    @Autowired
    private EmailService emailService;

    @GetMapping("/send-simple-email")
    public String sendSimpleEmail(@RequestParam String to, @RequestParam String subject, @RequestParam String body) {
        emailService.sendSimpleEmail(to, subject, body);
        return "Simple email sent successfully!";
    }

    @GetMapping("/send-html-email")
    public String sendHtmlEmail(@RequestParam String to, @RequestParam String subject) {
        String htmlContent = "<h1>Hello from Spring Boot!</h1>" +
                             "<p>This is an <b>HTML email</b> sent using Spring Boot.</p>" +
                             "<p>Best regards,<br/>Your App</p>";
        emailService.sendHtmlEmail(to, subject, htmlContent);
        return "HTML email sent successfully!";
    }
}
