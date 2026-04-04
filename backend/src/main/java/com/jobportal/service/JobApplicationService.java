package com.jobportal.service;

import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.model.Job;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

/**
 * JobApplicationService
 * Business logic for job applications
 * - Handles duplicate detection
 * - Manages user/job data enrichment
 * - Ensures data consistency
 */
@Service
public class JobApplicationService {
    
    @Autowired
    private JobApplicationRepository jobApplicationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    /**
     * Apply for a job
     * - Checks duplicate before saving
     * - Stores only jobId and userId (no DBRef)
     * 
     * @param jobId Job ID
     * @param userId User ID (job seeker)
     * @param coverLetter Application cover letter
     * @return Saved JobApplication
     * @throws IllegalArgumentException if user already applied
     */
    public JobApplication applyForJob(String jobId, String userId, String coverLetter) {
        // Check for duplicate application
        if (jobApplicationRepository.existsByUserIdAndJobId(userId, jobId)) {
            throw new IllegalArgumentException("You have already applied to this job");
        }
        
        // Verify job exists
        if (!jobRepository.existsById(jobId)) {
            throw new IllegalArgumentException("Job not found");
        }
        
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new IllegalArgumentException("User not found");
        }
        
        // Create and save application
        JobApplication application = new JobApplication(jobId, userId, coverLetter);
        return jobApplicationRepository.save(application);
    }
    
    /**
     * Get applications for a specific job
     * Returns enriched data with applicant details
     */
    public List<JobApplicationDTO> getApplicationsForJob(String jobId) {
        List<JobApplication> applications = jobApplicationRepository.findByJobId(jobId);
        return enrichApplicationsWithUserData(applications);
    }
    
    /**
     * Get applications for employer view (with user profile)
     */
    public List<EmployerApplicationWrapper> getApplicationsForEmployerView(String jobId) {
        List<JobApplication> applications = jobApplicationRepository.findByJobId(jobId);
        return applications.stream()
            .map(app -> wrapApplicationForEmployer(app))
            .toList();
    }
    
    /**
     * Wrap application with user profile for employer view
     */
    private EmployerApplicationWrapper wrapApplicationForEmployer(JobApplication app) {
        User user = userRepository.findById(app.getUserId()).orElse(null);
        EmployerApplicationWrapper wrapper = new EmployerApplicationWrapper();
        wrapper.setApplication(app);
        wrapper.setJobSeekerProfile(user);
        return wrapper;
    }
    
    /**
     * Get applications for job seeker view (with job details)
     */
    public List<JobSeekerApplicationWrapper> getApplicationsForJobSeekerView(String userId) {
        List<JobApplication> applications = jobApplicationRepository.findByUserId(userId);
        return applications.stream()
            .map(app -> wrapApplicationForJobSeeker(app))
            .toList();
    }
    
    /**
     * Wrap application with full job details for job seeker view (FLATTENED)
     */
    private JobSeekerApplicationWrapper wrapApplicationForJobSeeker(JobApplication app) {
        Job job = jobRepository.findById(app.getJobId()).orElse(null);
        return new JobSeekerApplicationWrapper(app, job);
    }
    
    /**
     * Get paginated applications for a job
     */
    public Page<JobApplication> getApplicationsForJobPaginated(String jobId, Pageable pageable) {
        return jobApplicationRepository.findByJobId(jobId, pageable);
    }
    
    /**
     * Get all applications by a user (job seeker)
     */
    public List<JobApplication> getApplicationsByUser(String userId) {
        return jobApplicationRepository.findByUserId(userId);
    }
    
    /**
     * Get paginated applications by user
     */
    public Page<JobApplication> getApplicationsByUserPaginated(String userId, Pageable pageable) {
        return jobApplicationRepository.findByUserId(userId, pageable);
    }
    
    /**
     * Update application status
     */
    public JobApplication updateApplicationStatus(String applicationId, String newStatus) {
        Optional<JobApplication> appOpt = jobApplicationRepository.findById(applicationId);
        if (appOpt.isEmpty()) {
            throw new IllegalArgumentException("Application not found");
        }
        
        JobApplication application = appOpt.get();
        application.setStatus(newStatus);
        return jobApplicationRepository.save(application);
    }
    
    /**
     * Withdraw application
     */
    public void withdrawApplication(String applicationId, String userId) {
        Optional<JobApplication> appOpt = jobApplicationRepository.findById(applicationId);
        if (appOpt.isEmpty()) {
            throw new IllegalArgumentException("Application not found");
        }
        
        JobApplication application = appOpt.get();
        if (!application.getUserId().equals(userId)) {
            throw new IllegalArgumentException("Unauthorized: Cannot withdraw another user's application");
        }
        
        jobApplicationRepository.deleteById(applicationId);
    }
    
    /**
     * Enrich applications with user data
     * Fetches User details for each application
     */
    private List<JobApplicationDTO> enrichApplicationsWithUserData(List<JobApplication> applications) {
        return applications.stream()
            .map(app -> enrichApplication(app))
            .toList();
    }
    
    /**
     * Enrich single application with user data
     */
    private JobApplicationDTO enrichApplication(JobApplication app) {
        User user = userRepository.findById(app.getUserId()).orElse(null);
        return new JobApplicationDTO(
            app.getId(),
            app.getJobId(),
            app.getUserId(),
            user != null ? user.getFirstName() + " " + user.getLastName() : "Unknown",
            user != null ? user.getEmail() : "--",
            app.getCoverLetter(),
            app.getStatus(),
            app.getAppliedAt()
        );
    }
    
    /**
     * DTO for enriched application response
     */
    public static class JobApplicationDTO {
        private String id;
        private String jobId;
        private String userId;
        private String applicantName;
        private String applicantEmail;
        private String coverLetter;
        private String status;
        private Object appliedAt;
        
        public JobApplicationDTO(String id, String jobId, String userId, String applicantName, 
                                String applicantEmail, String coverLetter, String status, Object appliedAt) {
            this.id = id;
            this.jobId = jobId;
            this.userId = userId;
            this.applicantName = applicantName;
            this.applicantEmail = applicantEmail;
            this.coverLetter = coverLetter;
            this.status = status;
            this.appliedAt = appliedAt;
        }
        
        // Getters
        public String getId() { return id; }
        public String getJobId() { return jobId; }
        public String getUserId() { return userId; }
        public String getApplicantName() { return applicantName; }
        public String getApplicantEmail() { return applicantEmail; }
        public String getCoverLetter() { return coverLetter; }
        public String getStatus() { return status; }
        public Object getAppliedAt() { return appliedAt; }
    }
    
    /**
     * Wrapper for employer view - shows applicant profile + application
     */
    public static class EmployerApplicationWrapper {
        private JobApplication application;
        private User jobSeekerProfile;
        
        public JobApplication getApplication() { return application; }
        public void setApplication(JobApplication application) { this.application = application; }
        public User getJobSeekerProfile() { return jobSeekerProfile; }
        public void setJobSeekerProfile(User jobSeekerProfile) { this.jobSeekerProfile = jobSeekerProfile; }
    }
    
    /**
     * Wrapper for job seeker view - shows application + job details (FLATTENED)
     * Frontend expects flat structure: id, jobId, userId, status, appliedAt, job, coverLetter
     */
    public static class JobSeekerApplicationWrapper {
        private String id;
        private String jobId;
        private String userId;
        private String coverLetter;
        private String status;
        private Object appliedAt;
        private Job job;
        
        public JobSeekerApplicationWrapper() {}
        
        public JobSeekerApplicationWrapper(JobApplication app, Job job) {
            this.id = app.getId();
            this.jobId = app.getJobId();
            this.userId = app.getUserId();
            this.coverLetter = app.getCoverLetter();
            this.status = app.getStatus();
            this.appliedAt = app.getAppliedAt();
            this.job = job;
        }
        
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        public String getJobId() { return jobId; }
        public void setJobId(String jobId) { this.jobId = jobId; }
        
        public String getUserId() { return userId; }
        public void setUserId(String userId) { this.userId = userId; }
        
        public String getCoverLetter() { return coverLetter; }
        public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }
        
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        
        public Object getAppliedAt() { return appliedAt; }
        public void setAppliedAt(Object appliedAt) { this.appliedAt = appliedAt; }
        
        public Job getJob() { return job; }
        public void setJob(Job job) { this.job = job; }
    }
}
