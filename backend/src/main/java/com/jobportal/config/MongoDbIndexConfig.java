package com.jobportal.config;

import com.jobportal.model.Job;
import com.jobportal.model.User;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.index.Index;
import org.springframework.data.mongodb.core.index.IndexOperations;
import org.springframework.stereotype.Component;
import jakarta.annotation.PostConstruct;

/**
 * MongoDB index configuration for optimal search performance
 * Creates indexes on searchable fields
 */
@Component
public class MongoDbIndexConfig {
    
    private final MongoTemplate mongoTemplate;
    
    public MongoDbIndexConfig(MongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }
    
    /**
     * Initialize indexes when application starts
     */
    @PostConstruct
    public void initIndexes() {
        createJobIndexes();
        createUserIndexes();
    }
    
    /**
     * Create indexes for Job collection
     */
    private void createJobIndexes() {
        IndexOperations indexOps = mongoTemplate.indexOps(Job.class);
        
        // Index on title for quick keyword search
        indexOps.ensureIndex(new Index().on("title", org.springframework.data.domain.Sort.Direction.ASC));
        
        // Index on skills array for skill-based search
        indexOps.ensureIndex(new Index().on("skills", org.springframework.data.domain.Sort.Direction.ASC));
        
        // Index on location for location filtering
        indexOps.ensureIndex(new Index().on("location", org.springframework.data.domain.Sort.Direction.ASC));
        
        // Compound index: location + jobType for common filter combination
        indexOps.ensureIndex(
            new Index()
                .on("location", org.springframework.data.domain.Sort.Direction.ASC)
                .on("jobType", org.springframework.data.domain.Sort.Direction.ASC)
        );
        
        // Index on active status for filtering active jobs
        indexOps.ensureIndex(new Index().on("active", org.springframework.data.domain.Sort.Direction.ASC));
        
        // Index on createdAt for sorting recent jobs
        indexOps.ensureIndex(new Index().on("createdAt", org.springframework.data.domain.Sort.Direction.DESC));
        
        // Index on viewCount for trending jobs
        indexOps.ensureIndex(new Index().on("viewCount", org.springframework.data.domain.Sort.Direction.DESC));
        
        // Index on employer for finding jobs by employer
        indexOps.ensureIndex(new Index().on("employer._id", org.springframework.data.domain.Sort.Direction.ASC));
    }
    
    /**
     * Create indexes for User collection
     */
    private void createUserIndexes() {
        IndexOperations indexOps = mongoTemplate.indexOps(User.class);
        
        // Index on skillsList for skill-based user search
        indexOps.ensureIndex(new Index().on("skillsList", org.springframework.data.domain.Sort.Direction.ASC));
        
        // Index on preferredLocation for location-based recommendations
        indexOps.ensureIndex(new Index().on("preferredLocation", org.springframework.data.domain.Sort.Direction.ASC));
    }
}
