package com.jobportal.controller;

import com.jobportal.model.Job;
import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.payload.response.SearchResultResponse;
import com.jobportal.payload.response.JobRecommendationResponse;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.services.UserPrincipal;
import com.jobportal.service.SearchService;
import com.jobportal.service.RecommendationService;
import com.jobportal.service.JobApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/jobs")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SearchService searchService;
    
    @Autowired
    private RecommendationService recommendationService;
    
    @Autowired
    private JobApplicationService jobApplicationService;

    // --- PUBLIC ENDPOINTS ---

    @GetMapping("/public")
    public ResponseEntity<Page<Job>> getAllJobs(@RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(jobRepository.findByActiveTrue(pageable));
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable String id) {
        Optional<Job> job = jobRepository.findById(id);
        return job.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/public/search")
    public ResponseEntity<Page<Job>> searchJobs(@RequestParam String q,
                                                @RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(jobRepository.findBySearchTerm(q, pageable));
    }

    @GetMapping("/public/filter")
    public ResponseEntity<Page<Job>> filterJobs(@RequestParam(required = false) String location,
                                                @RequestParam(required = false) String jobType,
                                                @RequestParam(required = false) String experienceLevel,
                                                @RequestParam(required = false) Double minSalary,
                                                @RequestParam(required = false) Double maxSalary,
                                                @RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Job> allJobs = jobRepository.findByActiveTrue(pageable);

        List<Job> filtered = allJobs.stream()
                .filter(job -> location == null || location.isBlank() || location.equalsIgnoreCase(job.getLocation()))
                .filter(job -> jobType == null || jobType.isBlank() || jobType.equalsIgnoreCase(job.getJobType()))
                .filter(job -> experienceLevel == null || experienceLevel.isBlank() || experienceLevel.equalsIgnoreCase(job.getExperienceLevel()))
                .filter(job -> minSalary == null || job.getSalary() == null || job.getSalary() >= minSalary)
                .filter(job -> maxSalary == null || job.getSalary() == null || job.getSalary() <= maxSalary)
                .toList();

        Page<Job> filteredPage = new org.springframework.data.domain.PageImpl<>(filtered, pageable, filtered.size());
        return ResponseEntity.ok(filteredPage);
    }

    // ===== INTELLIGENT SEARCH ENDPOINTS =====
    
    /**
     * Advanced search with relevance scoring and keyword matching
     * GET /jobs/search/intelligent?q=java spring boot&location=pune&minSalary=500000
     */
    @GetMapping("/search/intelligent")
    public ResponseEntity<Page<SearchResultResponse>> intelligentSearch(
            @RequestParam(defaultValue = "") String q,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) String experienceLevel,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        List<String> keywords = searchService.extractAndNormalizeKeywords(q);
        
        // Get user's skills if authenticated (optional)
        List<String> userSkills = new java.util.ArrayList<>();
        
        Page<SearchResultResponse> results = searchService.advancedSearch(
                q, location, jobType, experienceLevel, minSalary, maxSalary, userSkills, pageable
        );
        
        return ResponseEntity.ok(results);
    }
    
    /**
     * Intelligent search with user authentication (personalized)
     * Includes user skills in matching
     * GET /jobs/search/intelligent/personalized?q=java
     */
    @GetMapping("/search/intelligent/personalized")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<Page<SearchResultResponse>> intelligentSearchPersonalized(
            @RequestParam(defaultValue = "") String q,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String jobType,
            @RequestParam(required = false) String experienceLevel,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findById(userPrincipal.getId()).orElse(null);
        
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        
        Pageable pageable = PageRequest.of(page, size);
        List<String> userSkills = user.getSkillsList() != null ? user.getSkillsList() : new java.util.ArrayList<>();
        
        Page<SearchResultResponse> results = searchService.advancedSearch(
                q, location, jobType, experienceLevel, minSalary, maxSalary, userSkills, pageable
        );
        
        return ResponseEntity.ok(results);
    }
    
    /**
     * Get trending jobs (popular by views and applications)
     * GET /jobs/trending
     */
    @GetMapping("/trending")
    public ResponseEntity<Page<SearchResultResponse>> getTrendingJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<SearchResultResponse> trendingJobs = recommendationService.getRecentJobs(pageable);
        return ResponseEntity.ok(trendingJobs);
    }
    
    /**
     * Get personalized job recommendations for logged-in user
     * GET /jobs/recommended
     * Recommendations based on: skills, location, similar jobs applied
     */
    @GetMapping("/recommended")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getRecommendedJobs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Pageable pageable = PageRequest.of(page, size);
        
        Page<SearchResultResponse> recommendations = recommendationService.getRecommendations(
                userPrincipal.getId(), pageable
        );
        
        JobRecommendationResponse response = new JobRecommendationResponse(
                (List<SearchResultResponse>) recommendations.getContent(),
                "skill_match",
                (int) recommendations.getTotalElements(),
                page,
                size
        );
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/jobseeker/applications/{applicationId}")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> withdrawApplication(@PathVariable String applicationId,
                                                 Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            jobApplicationService.withdrawApplication(applicationId, userPrincipal.getId());
            return ResponseEntity.ok(new MessageResponse("Application withdrawn successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(e.getMessage().contains("Unauthorized") ? 403 : 404).body(new MessageResponse(e.getMessage()));
        }
    }

    // --- EMPLOYER ENDPOINTS ---

    @GetMapping("/employer/my-jobs")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> getMyJobs(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        if (employer == null) return ResponseEntity.notFound().build();

        List<Job> jobs = jobRepository.findByEmployerId(employer.getId());
        // For each job, fetch application count (using jobId)
        List<JobWithApplicationStats> jobStats = jobs.stream().map(job -> {
            int appCount = (int) jobApplicationRepository.countByJobId(job.getId());
            int activeCount = jobRepository.findByEmployerId(employer.getId()).stream().filter(Job::isActive).toList().size();
            return new JobWithApplicationStats(job, appCount, activeCount);
        }).collect(Collectors.toList());

        return ResponseEntity.ok(jobStats);
    }

    @GetMapping("/employer/{jobId}/applications")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> getApplicationsForJob(@PathVariable String jobId, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);

        Optional<Job> jobOpt = jobRepository.findById(jobId);
        if (employer == null || jobOpt.isEmpty()) return ResponseEntity.notFound().build();
        Job job = jobOpt.get();
        if (!job.getEmployerId().equals(employer.getId())) return ResponseEntity.status(403).build();

        // Fetch enriched applications with user profile data
        List<JobApplicationService.EmployerApplicationWrapper> wrappedApps = jobApplicationService.getApplicationsForEmployerView(jobId);
        return ResponseEntity.ok(wrappedApps);
    }

    @PostMapping("/employer/{jobId}/applications/{applicationId}/status")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable String jobId,
                                                    @PathVariable String applicationId,
                                                    @RequestBody StatusUpdateRequest req,
                                                    Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        Optional<JobApplication> appOpt = jobApplicationRepository.findById(applicationId);
        Optional<Job> jobOpt = jobRepository.findById(jobId);

        if (employer == null || appOpt.isEmpty() || jobOpt.isEmpty()) return ResponseEntity.notFound().build();
        Job job = jobOpt.get();
        if (!job.getEmployerId().equals(employer.getId())) return ResponseEntity.status(403).build();

        JobApplication application = appOpt.get();
        application.setStatus(req.getStatus());
        jobApplicationRepository.save(application);

        return ResponseEntity.ok(new MessageResponse("Application status updated"));
    }

    @PostMapping("/employer")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<Job> createJob(@Valid @RequestBody Job job, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        if (employer == null) return ResponseEntity.badRequest().build();
        job.setEmployerId(employer.getId());
        job.setCompanyName(employer.getCompanyName());
        Job savedJob = jobRepository.save(job);
        return ResponseEntity.ok(savedJob);
    }

    @PutMapping("/employer/{id}")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> updateJob(@PathVariable String id,
                                       @Valid @RequestBody Job jobDetails,
                                       Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        Optional<Job> jobOpt = jobRepository.findById(id);
        if (jobOpt.isEmpty() || !jobOpt.get().getEmployerId().equals(employer.getId())) return ResponseEntity.notFound().build();

        Job job = jobOpt.get();
        job.setTitle(jobDetails.getTitle());
        job.setDescription(jobDetails.getDescription());
        job.setLocation(jobDetails.getLocation());
        job.setJobType(jobDetails.getJobType());
        job.setSalary(jobDetails.getSalary());
        job.setRequirements(jobDetails.getRequirements());
        job.setSkills(jobDetails.getSkills());
        job.setExperienceLevel(jobDetails.getExperienceLevel());
        Job updatedJob = jobRepository.save(job);
        return ResponseEntity.ok(updatedJob);
    }

    @DeleteMapping("/employer/{id}")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> deleteJob(@PathVariable String id, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        Optional<Job> jobOpt = jobRepository.findById(id);
        if (jobOpt.isEmpty() || !jobOpt.get().getEmployerId().equals(employer.getId())) return ResponseEntity.notFound().build();
        jobRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // --- JOB SEEKER ENDPOINTS ---

    @PostMapping("/{jobId}/apply")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> applyForJob(@PathVariable String jobId,
                                         @RequestBody ApplicationRequest request,
                                         Authentication authentication) {
        try {
            UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
            String userId = userPrincipal.getId();
            String coverLetter = request.getCoverLetter();
            
            // Service handles duplicate detection, validation, and saving
            JobApplication application = jobApplicationService.applyForJob(jobId, userId, coverLetter);
            return ResponseEntity.ok(new MessageResponse("Application submitted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    @GetMapping("/jobseeker/applications")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getMyApplications(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        List<JobApplicationService.JobSeekerApplicationWrapper> applications = 
            jobApplicationService.getApplicationsForJobSeekerView(userPrincipal.getId());
        return ResponseEntity.ok(applications);
    }

    // --- INNER CLASSES ---

    public static class JobWithApplicationStats {
        private Job job;
        private int totalApplications;
        private int activeJobs;
        public JobWithApplicationStats(Job job, int totalApplications, int activeJobs) {
            this.job = job;
            this.totalApplications = totalApplications;
            this.activeJobs = activeJobs;
        }
        public Job getJob() { return job; }
        public int getTotalApplications() { return totalApplications; }
        public int getActiveJobs() { return activeJobs; }
    }

    public static class JobApplicationWithUser {
        private JobApplication application;
        private User jobSeekerProfile;
        public JobApplicationWithUser(JobApplication application, User jobSeekerProfile) {
            this.application = application;
            this.jobSeekerProfile = jobSeekerProfile;
        }
        public JobApplication getApplication() { return application; }
        public User getJobSeekerProfile() { return jobSeekerProfile; }
    }

    public static class StatusUpdateRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class ApplicationRequest {
        @NotBlank
        private String coverLetter;
        public String getCoverLetter() { return coverLetter; }
        public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }
    }

    public static class MessageResponse {
        private String message;
        public MessageResponse(String message) { this.message = message; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
    }
}
