package com.jobportal.controller;

import com.jobportal.model.Job;
import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.services.UserPrincipal;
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

    // --- EMPLOYER ENDPOINTS ---

    @GetMapping("/employer/my-jobs")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<?> getMyJobs(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User employer = userRepository.findById(userPrincipal.getId()).orElse(null);
        if (employer == null) return ResponseEntity.notFound().build();

        List<Job> jobs = jobRepository.findByEmployer(employer);
        // For each job, fetch application count
        List<JobWithApplicationStats> jobStats = jobs.stream().map(job -> {
            int appCount = jobApplicationRepository.findByJob(job).size();
            int activeCount = jobRepository.findByEmployer(employer).stream().filter(Job::isActive).toList().size();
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
        if (!job.getEmployer().getId().equals(employer.getId())) return ResponseEntity.status(403).build();

        // Fetch applications, include jobseeker profile
        List<JobApplication> applications = jobApplicationRepository.findByJob(job);
        List<JobApplicationWithUser> detailedApps = applications.stream()
            .map(app -> {
                User js = app.getJobSeeker();
                if (js != null) js.setPassword(null);
                return new JobApplicationWithUser(app, js);
            })
            .collect(Collectors.toList());

        return ResponseEntity.ok(detailedApps);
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
        if (!job.getEmployer().getId().equals(employer.getId())) return ResponseEntity.status(403).build();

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
        job.setEmployer(employer);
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
        if (jobOpt.isEmpty() || !jobOpt.get().getEmployer().getId().equals(employer.getId())) return ResponseEntity.notFound().build();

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
        if (jobOpt.isEmpty() || !jobOpt.get().getEmployer().getId().equals(employer.getId())) return ResponseEntity.notFound().build();
        jobRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // --- JOB SEEKER ENDPOINTS ---

    @PostMapping("/{jobId}/apply")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> applyForJob(@PathVariable String jobId,
                                         @RequestBody ApplicationRequest request,
                                         Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User jobSeeker = userRepository.findById(userPrincipal.getId()).orElse(null);
        Job job = jobRepository.findById(jobId).orElse(null);
        if (jobSeeker == null || job == null) return ResponseEntity.badRequest().build();

        Optional<JobApplication> existingApplication = jobApplicationRepository.findByJobAndJobSeeker(job, jobSeeker);
        if (existingApplication.isPresent())
            return ResponseEntity.badRequest().body(new MessageResponse("Already applied for this job"));

        JobApplication application = new JobApplication();
        application.setJob(job);
        application.setJobSeeker(jobSeeker);
        application.setCoverLetter(request.getCoverLetter());
        jobApplicationRepository.save(application);
        return ResponseEntity.ok(new MessageResponse("Application submitted successfully"));
    }

    @GetMapping("/jobseeker/applications")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ResponseEntity<?> getMyApplications(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User jobSeeker = userRepository.findById(userPrincipal.getId()).orElse(null);
        if (jobSeeker == null) return ResponseEntity.notFound().build();
        List<JobApplication> applications = jobApplicationRepository.findByJobSeeker(jobSeeker);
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
