package com.jobportal.repository;

import com.jobportal.model.Job;
import com.jobportal.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends MongoRepository<Job, String> {
    List<Job> findByEmployer(User employer);
    Page<Job> findByActiveTrue(Pageable pageable);
    
    @Query("{ 'active': true, '$or': [" +
           "{ 'title': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'description': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'location': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'skills': { '$regex': ?0, '$options': 'i' } }" +
           "] }")
    Page<Job> findBySearchTerm(String searchTerm, Pageable pageable);
    
    Page<Job> findByActiveTrueAndLocation(String location, Pageable pageable);
    Page<Job> findByActiveTrueAndJobType(String jobType, Pageable pageable);
    Page<Job> findByActiveTrueAndExperienceLevel(String experienceLevel, Pageable pageable);
}
