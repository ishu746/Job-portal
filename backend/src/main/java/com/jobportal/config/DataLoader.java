package com.jobportal.config;

import com.jobportal.model.ERole;
import com.jobportal.model.Role;
import com.jobportal.model.User;
import com.jobportal.repository.RoleRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder; // ✅ BCryptPasswordEncoder inject होगा

    @Override
    public void run(String... args) throws Exception {
        // Roles create करें
        if (roleRepository.count() == 0) {
            Role employerRole = new Role(ERole.ROLE_EMPLOYER);
            Role jobSeekerRole = new Role(ERole.ROLE_JOB_SEEKER);
            roleRepository.save(employerRole);
            roleRepository.save(jobSeekerRole);
            System.out.println("✅ Roles initialized successfully!");
        }
        
        // Test BCryptPasswordEncoder - देखें कि properly work कर रहा है या नहीं
        String testPassword = "ishu@1234";
        String encodedPassword = passwordEncoder.encode(testPassword);
        System.out.println("🔐 Test BCrypt Encoding:");
        System.out.println("Raw Password: " + testPassword);
        System.out.println("Encoded Password: " + encodedPassword);
        System.out.println("Password Matches: " + passwordEncoder.matches(testPassword, encodedPassword));
        
        // Delete existing user if exists (for testing)
        if (userRepository.existsByUsername("ishu_3023")) {
            System.out.println("🗑️ Deleting existing user for fresh creation...");
            userRepository.findByUsername("ishu_3023").ifPresent(user -> userRepository.delete(user));
        }
        
        // Create fresh test user with properly encoded password
        User testUser = new User();
        testUser.setUsername("ishu_3023");
        testUser.setEmail("ishu@test.com");
        testUser.setPassword(passwordEncoder.encode("ishu@1234")); // ✅ Properly encoded
        testUser.setFirstName("Ishu");
        testUser.setLastName("Test");
        testUser.setPhoneNumber("1234567890");
        
        // Assign job seeker role
        Role jobSeekerRole = roleRepository.findByName(ERole.ROLE_JOB_SEEKER)
                .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
        Set<Role> roles = new HashSet<>();
        roles.add(jobSeekerRole);
        testUser.setRoles(roles);
        
        userRepository.save(testUser);
        System.out.println("✅ Fresh test user 'ishu_3023' created with BCrypt password!");
        System.out.println("Username: ishu_3023");
        System.out.println("Password: ishu@1234");
        System.out.println("Encoded in DB: " + testUser.getPassword());
    }
}
