package com.qlms.api.initBackend;


import com.qlms.api.model.Role;
import com.qlms.api.model.User;
import com.qlms.api.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;

import java.time.LocalDateTime;

@Component
public class AdminInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // You can set these in application.properties or hardcode here
    @Value("${admin.email:admin@qlms.com}")
    private String adminEmail;

    @Value("${admin.password:admin123}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        if (!userRepo.existsByRole(Role.ADMIN)) {
            User admin = new User();
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(Role.ADMIN);
            admin.setApproved(true);
            admin.setEnabled(true);
            admin.setRegistrationDateTime(LocalDateTime.now());
            userRepo.save(admin);
            System.out.println("admin created: " + adminEmail+"\nwith password="+adminPassword);
        } else {
            System.out.println("Admin already exists. Skipping admin creation.");
        }
    }
}
