package com.jobportal.repository;

import com.jobportal.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    
    /**
     * Find users with any of the given skills
     */
    @Query("{ 'skillsList': { '$in': ?0 } }")
    List<User> findUsersBySkills(List<String> skills);
    
    /**
     * Find users by preferred location
     */
    List<User> findByPreferredLocation(String location);
}
