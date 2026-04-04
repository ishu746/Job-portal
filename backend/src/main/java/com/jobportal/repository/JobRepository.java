package com.jobportal.repository;

import com.jobportal.model.Job;
import com.jobportal.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.Aggregation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends MongoRepository<Job, String> {
    
    // ===== BASIC QUERIES =====
    List<Job> findByEmployerId(String employerId);
    Page<Job> findByActiveTrue(Pageable pageable);
    
    // ===== EXISTING SEARCH =====
    @Query("{ 'active': true, '$or': [" +
           "{ 'title': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'description': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'location': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'skills': { '$regex': ?0, '$options': 'i' } }" +
           "] }")
    Page<Job> findBySearchTerm(String searchTerm, Pageable pageable);
    
    // ===== ENHANCED SEARCH QUERIES =====
    
    /**
     * Case-insensitive partial search in title and description
     */
    @Query("{ 'active': true, '$or': [" +
           "{ 'title': { '$regex': ?0, '$options': 'i' } }," +
           "{ 'description': { '$regex': ?0, '$options': 'i' } }" +
           "] }")
    Page<Job> findByTitleOrDescriptionContaining(String keyword, Pageable pageable);
    
    /**
     * Search jobs by required skills (any skill match)
     */
    @Query("{ 'active': true, 'skills': { '$in': ?0 } }")
    List<Job> findJobsBySkills(List<String> skills);
    
    /**
     * Search jobs by required skills with pagination
     */
    @Query("{ 'active': true, 'skills': { '$in': ?0 } }")
    Page<Job> findJobsBySkillsPageable(List<String> skills, Pageable pageable);
    
    /**
     * Find jobs with specific location and status
     */
    Page<Job> findByActiveTrueAndLocation(String location, Pageable pageable);
    Page<Job> findByActiveTrueAndJobType(String jobType, Pageable pageable);
    Page<Job> findByActiveTrueAndExperienceLevel(String experienceLevel, Pageable pageable);
    
    /**
     * Complex filter: location, jobType, experienceLevel
     */
    @Query("{ 'active': true, 'location': ?0, 'jobType': ?1, 'experienceLevel': ?2 }")
    Page<Job> findByLocationJobTypeAndExperienceLevel(String location, String jobType, String experienceLevel, Pageable pageable);
    
    /**
     * Find trending jobs by view count
     */
    @Query("{ 'active': true }")
    Page<Job> findTrendingJobs(Pageable pageable); // Will sort in service layer
    
    /**
     * Find recent jobs by creation date
     */
    Page<Job> findByActiveTrueOrderByCreatedAtDesc(Pageable pageable);
    
    /**
     * Find jobs by location and skills
     */
    @Query("{ 'active': true, 'location': ?0, 'skills': { '$in': ?1 } }")
    Page<Job> findByLocationAndSkills(String location, List<String> skills, Pageable pageable);
    
    /**
     * Find jobs with all required skills (strict match)
     */
    @Query("{ 'active': true, 'skills': { '$all': ?0 } }")
    Page<Job> findJobsByAllSkills(List<String> skills, Pageable pageable);
}
