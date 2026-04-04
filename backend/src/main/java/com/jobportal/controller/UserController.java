package com.jobportal.controller;

import com.jobportal.model.User;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.services.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

import java.util.Map;
import java.util.Optional;
import java.util.List;
import java.util.ArrayList;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/users")
public class UserController {
    
    @Autowired
    private UserRepository userRepository;

    private final Path uploadsDir = Paths.get(System.getProperty("user.dir"), "uploads");

    private Path ensureDirectory(String sub) throws Exception {
        Path dir = uploadsDir.resolve(sub);
        if (!Files.exists(dir)) Files.createDirectories(dir);
        return dir;
    }
    
    @GetMapping("/profile")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getProfile(Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            
            Optional<User> userOpt = userRepository.findById(userPrincipal.getId());
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                user.setPassword(null);
                return ResponseEntity.ok(user);
            }
            
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching profile: " + e.getMessage());
        }
    }
    
    @PutMapping("/profile")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('JOB_SEEKER')")
    public ResponseEntity<?> updateProfile(@RequestBody User profileData, Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            String userId = userPrincipal.getId();
            
            Optional<User> userOpt = userRepository.findById(userId);
            if (userOpt.isPresent()) {
                User existingUser = userOpt.get();
                
                // Only update non-null fields
                if (profileData.getFirstName() != null) {
                    existingUser.setFirstName(profileData.getFirstName());
                }
                if (profileData.getLastName() != null) {
                    existingUser.setLastName(profileData.getLastName());
                }
                if (profileData.getPhoneNumber() != null) {
                    existingUser.setPhoneNumber(profileData.getPhoneNumber());
                }
                if (profileData.getSkills() != null) {
                    existingUser.setSkills(profileData.getSkills());
                }
                if (profileData.getExperience() != null) {
                    existingUser.setExperience(profileData.getExperience());
                }
                if (profileData.getCompanyName() != null) {
                    existingUser.setCompanyName(profileData.getCompanyName());
                }
                if (profileData.getCompanyDescription() != null) {
                    existingUser.setCompanyDescription(profileData.getCompanyDescription());
                }
                
                User savedUser = userRepository.save(existingUser);
                savedUser.setPassword(null);
                
                return ResponseEntity.ok(savedUser);
            }
            
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating profile: " + e.getMessage());
        }
    }

    @PostMapping("/upload-resume")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> uploadResume(@RequestParam("resume") MultipartFile resume, Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            String userId = userPrincipal.getId();

            Optional<User> userOpt = userRepository.findById(userId);
            if (userOpt.isEmpty()) return ResponseEntity.notFound().build();
            User user = userOpt.get();

            if (resume.isEmpty()) return ResponseEntity.badRequest().body("Empty file");

            Path dir = ensureDirectory("resumes");
            String filename = userId + "_" + System.currentTimeMillis() + "_" + resume.getOriginalFilename();
            Path target = dir.resolve(filename).normalize();
            Files.copy(resume.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            // store relative path
            String stored = "resumes/" + filename;
            user.setResumePath(stored);
            userRepository.save(user);

            return ResponseEntity.ok(Map.of("message", "Resume uploaded successfully", "path", stored));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error uploading resume: " + e.getMessage());
        }
    }

    @PostMapping("/upload-certificate")
    @PreAuthorize("hasRole('JOB_SEEKER') or hasRole('EMPLOYER')")
    public ResponseEntity<?> uploadCertificate(@RequestParam("certificate") MultipartFile certificate, Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            String userId = userPrincipal.getId();

            Optional<User> userOpt = userRepository.findById(userId);
            if (userOpt.isEmpty()) return ResponseEntity.notFound().build();
            User user = userOpt.get();

            if (certificate.isEmpty()) return ResponseEntity.badRequest().body("Empty file");

            Path dir = ensureDirectory("certificates");
            String filename = userId + "_" + System.currentTimeMillis() + "_" + certificate.getOriginalFilename();
            Path target = dir.resolve(filename).normalize();
            Files.copy(certificate.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            String stored = "certificates/" + filename;
            List<String> certs = user.getCertificatePaths();
            if (certs == null) certs = new ArrayList<>();
            certs.add(stored);
            user.setCertificatePaths(certs);
            userRepository.save(user);

            return ResponseEntity.ok(Map.of("message", "Certificate uploaded successfully", "path", stored));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error uploading certificate: " + e.getMessage());
        }
    }

    @PostMapping("/upload-avatar")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('JOB_SEEKER')")
    public ResponseEntity<?> uploadAvatar(@RequestParam("avatar") MultipartFile avatar, Authentication authentication) {
        try {
            if (avatar.isEmpty()) return ResponseEntity.badRequest().body("Empty file");

            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            User user = userRepository.findById(userPrincipal.getId()).orElse(null);
            if (user == null) return ResponseEntity.notFound().build();

            Path dir = ensureDirectory("avatars");
            String filename = user.getId() + "_" + System.currentTimeMillis() + "_" + avatar.getOriginalFilename();
            Path target = dir.resolve(filename).normalize();
            Files.copy(avatar.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            String stored = "avatars/" + filename;
            user.setAvatarPath(stored);
            userRepository.save(user);

            return ResponseEntity.ok(Map.of("message", "Avatar uploaded successfully", "path", stored));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error uploading avatar: " + e.getMessage());
        }
    }

    @GetMapping("/{userId}/resume")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getResumeFile(@PathVariable String userId) {
        try {
            Optional<User> userOpt = userRepository.findById(userId);
            if (userOpt.isEmpty()) return ResponseEntity.notFound().build();
            User user = userOpt.get();
            String resumePath = user.getResumePath();
            if (resumePath == null || resumePath.isEmpty()) return ResponseEntity.notFound().build();

            Path file = uploadsDir.resolve(resumePath).normalize();
            Resource resource = new UrlResource(file.toUri());
            if (!resource.exists()) return ResponseEntity.notFound().build();

            String contentType = Files.probeContentType(file);
            if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + file.getFileName().toString() + "\"")
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching resume: " + e.getMessage());
        }
    }
    
    @GetMapping("/dashboard-stats")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getDashboardStats(Authentication authentication) {
        return ResponseEntity.ok(Map.of(
            "message", "Dashboard stats working",
            "user", authentication.getName()
        ));
    }
}
