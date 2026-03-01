package com.jobportal.repository;

import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.model.Job;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository extends MongoRepository<JobApplication, String> {
    List<JobApplication> findByJobSeeker(User jobSeeker);
    List<JobApplication> findByJob(Job job);
    Optional<JobApplication> findByJobAndJobSeeker(Job job, User jobSeeker);
    List<JobApplication> findByJobEmployer(User employer);
}
