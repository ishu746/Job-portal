package com.jobportal.repository;

import com.jobportal.model.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * JobApplicationRepository - Query by String IDs ONLY
 * No DBRef-based queries to ensure consistency
 */
@Repository
public interface JobApplicationRepository extends MongoRepository<JobApplication, String> {
    
    // Query by userId (job seeker's applications)
    List<JobApplication> findByUserId(String userId);
    Page<JobApplication> findByUserId(String userId, Pageable pageable);
    
    // Query by jobId (applications for a specific job)
    List<JobApplication> findByJobId(String jobId);
    Page<JobApplication> findByJobId(String jobId, Pageable pageable);
    
    // Check for duplicate application
    boolean existsByUserIdAndJobId(String userId, String jobId);
    
    // Get specific application
    Optional<JobApplication> findByUserIdAndJobId(String userId, String jobId);
    
    // Query by status
    List<JobApplication> findByJobIdAndStatus(String jobId, String status);
    
    // Count applications for a job
    long countByJobId(String jobId);
}
