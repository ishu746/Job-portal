package com.jobportal.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.index.CompoundIndex;

import java.time.LocalDateTime;

/**
 * JobApplication Entity - Clean data model with NO DBRef
 * Stores only:
 * - jobId (reference to Job)
 * - userId (reference to User)
 * - application metadata
 * 
 * This approach ensures:
 * 1. Data consistency across restarts
 * 2. Reliable duplicate detection
 * 3. No stale DBRef issues
 * 4. Easy data migration
 */
@Document(collection = "job_applications")
@CompoundIndex(name = "userId_jobId_idx", def = "{'userId': 1, 'jobId': 1}", unique = true)
public class JobApplication {
    
    @Id
    private String id;
    
    private String jobId;          // Reference to Job collection
    private String userId;         // Reference to User collection (job seeker)
    private String coverLetter;
    private String status = "PENDING"; // PENDING, REVIEWED, ACCEPTED, REJECTED
    
    @CreatedDate
    private LocalDateTime appliedAt;
    
    // Constructors
    public JobApplication() {}
    
    public JobApplication(String jobId, String userId, String coverLetter) {
        this.jobId = jobId;
        this.userId = userId;
        this.coverLetter = coverLetter;
        this.status = "PENDING";
    }
    
    // Getters and Setters
    public String getId() { 
        return id; 
    }
    
    public void setId(String id) { 
        this.id = id; 
    }
    
    public String getJobId() { 
        return jobId; 
    }
    
    public void setJobId(String jobId) { 
        this.jobId = jobId; 
    }
    
    public String getUserId() { 
        return userId; 
    }
    
    public void setUserId(String userId) { 
        this.userId = userId; 
    }
    
    public String getCoverLetter() { 
        return coverLetter; 
    }
    
    public void setCoverLetter(String coverLetter) { 
        this.coverLetter = coverLetter; 
    }
    
    public String getStatus() { 
        return status; 
    }
    
    public void setStatus(String status) { 
        this.status = status; 
    }
    
    public LocalDateTime getAppliedAt() { 
        return appliedAt; 
    }
    
    public void setAppliedAt(LocalDateTime appliedAt) { 
        this.appliedAt = appliedAt; 
    }
}
