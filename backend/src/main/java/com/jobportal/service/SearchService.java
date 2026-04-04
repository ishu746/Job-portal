package com.jobportal.service;

import com.jobportal.model.Job;
import com.jobportal.model.User;
import com.jobportal.payload.response.SearchResultResponse;
import com.jobportal.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Intelligent search service with relevance scoring
 * Scoring Formula:
 * finalScore = (titleScore * 0.4) + (skillScore * 0.3) + (descScore * 0.2) + (locationScore * 0.1)
 */
@Service
public class SearchService {
    
    @Autowired
    private JobRepository jobRepository;
    
    /**
     * Advanced search with relevance scoring
     * Supports multiple keywords with intelligent ranking
     */
    public Page<SearchResultResponse> advancedSearch(
            String query,
            String location,
            String jobType,
            String experienceLevel,
            Double minSalary,
            Double maxSalary,
            List<String> userSkills,
            Pageable pageable) {
        
        // Split keywords
        String[] keywords = query.toLowerCase().split("\\s+");
        
        // Get all active jobs (or use filters if provided)
        Page<Job> jobs;
        
        if (location != null && !location.isBlank()) {
            jobs = jobRepository.findByActiveTrueAndLocation(location, pageable);
        } else {
            jobs = jobRepository.findByActiveTrue(pageable);
        }
        
        // Score and rank jobs
        List<SearchResultResponse> scoredResults = jobs.getContent().stream()
                .map(job -> scoreJob(job, keywords, userSkills, location))
                .filter(result -> passesFilters(result, minSalary, maxSalary, jobType, experienceLevel))
                .sorted((a, b) -> b.getRelevanceScore().compareTo(a.getRelevanceScore()))
                .collect(Collectors.toList());
        
        return new PageImpl<>(scoredResults, pageable, scoredResults.size());
    }
    
    /**
     * Calculate relevance score for a job
     */
    public SearchResultResponse scoreJob(Job job, String[] keywords, List<String> userSkills, String preferredLocation) {
        SearchResultResponse result = new SearchResultResponse(job);
        
        // Component scores (0-100)
        double titleScore = calculateTitleScore(job.getTitle(), keywords);
        double skillScore = calculateSkillScore(job.getSkills(), userSkills);
        double descriptionScore = calculateDescriptionScore(job.getDescription(), keywords);
        double locationScore = calculateLocationScore(job.getLocation(), preferredLocation);
        
        // Weighted formula
        double finalScore = (titleScore * 0.4) + (skillScore * 0.3) + (descriptionScore * 0.2) + (locationScore * 0.1);
        
        result.setRelevanceScore(Math.min(100.0, finalScore));
        result.setSkillMatchPercentage(skillScore);
        
        // Calculate matched skills
        List<String> matchedSkills = findMatchedSkills(job.getSkills(), userSkills);
        result.setMatchedSkills(matchedSkills);
        
        // Set match reason
        String reason = generateMatchReason(titleScore, skillScore, descriptionScore, locationScore);
        result.setMatchReason(reason);
        
        return result;
    }
    
    /**
     * Title match scoring (highest priority)
     * Exact match = 100, Partial match = 70, Keyword in title = 50
     */
    private double calculateTitleScore(String title, String[] keywords) {
        if (title == null || title.isBlank()) return 0;
        
        String titleLower = title.toLowerCase();
        int matchCount = 0;
        
        for (String keyword : keywords) {
            if (titleLower.contains(keyword)) {
                matchCount++;
            }
        }
        
        // Calculate score based on match count
        double score = (matchCount * 100.0) / keywords.length;
        return Math.min(100.0, score * 1.5); // Boost title matches
    }
    
    /**
     * Description match scoring (medium priority)
     * Keyword found multiple times = higher score
     */
    private double calculateDescriptionScore(String description, String[] keywords) {
        if (description == null || description.isBlank()) return 0;
        
        String descLower = description.toLowerCase();
        int totalMatches = 0;
        
        for (String keyword : keywords) {
            int count = countOccurrences(descLower, keyword);
            totalMatches += count;
        }
        
        // Score: more matches = higher score, max at keyword.length matches
        double score = Math.min(100.0, (totalMatches * 20.0));
        return Math.min(100.0, score);
    }
    
    /**
     * Skill match scoring (high priority for relevance)
     * Percentage of user skills matching job requirements
     */
    private double calculateSkillScore(List<String> jobSkills, List<String> userSkills) {
        if (jobSkills == null || jobSkills.isEmpty() || userSkills == null || userSkills.isEmpty()) {
            return 0;
        }
        
        Set<String> jobSkillsSet = jobSkills.stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());
        
        Set<String> userSkillsSet = userSkills.stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());
        
        // Count matching skills
        long matches = userSkillsSet.stream()
                .filter(jobSkillsSet::contains)
                .count();
        
        // Score as percentage of job skills
        double score = (matches * 100.0) / jobSkills.size();
        return Math.min(100.0, score);
    }
    
    /**
     * Location match scoring
     * Exact match = 100, Different = 0
     */
    private double calculateLocationScore(String jobLocation, String preferredLocation) {
        if (preferredLocation == null || preferredLocation.isBlank()) {
            return 50; // Neutral if no preference specified
        }
        
        if (jobLocation != null && jobLocation.equalsIgnoreCase(preferredLocation)) {
            return 100;
        }
        
        if (jobLocation != null && jobLocation.toLowerCase().contains("remote")) {
            return 80; // High score for remote jobs
        }
        
        return 0;
    }
    
    /**
     * Find skills that match between user and job
     */
    private List<String> findMatchedSkills(List<String> jobSkills, List<String> userSkills) {
        if (jobSkills == null || userSkills == null) return new ArrayList<>();
        
        Set<String> jobSkillsLower = jobSkills.stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());
        
        return userSkills.stream()
                .filter(skill -> jobSkillsLower.contains(skill.toLowerCase()))
                .collect(Collectors.toList());
    }
    
    /**
     * Generate human-readable match reason
     */
    private String generateMatchReason(double titleScore, double skillScore, double descScore, double locScore) {
        if (titleScore > 70) return "Great title match!";
        if (skillScore > 70) return "Strong skill match!";
        if (titleScore > 50 && skillScore > 50) return "Good overall match";
        if (locScore > 70) return "Perfect location match";
        return "Relevant job";
    }
    
    /**
     * Apply additional filters
     */
    private boolean passesFilters(SearchResultResponse job, Double minSalary, Double maxSalary, String jobType, String experienceLevel) {
        if (minSalary != null && (job.getSalary() == null || job.getSalary() < minSalary)) {
            return false;
        }
        if (maxSalary != null && (job.getSalary() != null && job.getSalary() > maxSalary)) {
            return false;
        }
        if (jobType != null && !job.getJobType().equalsIgnoreCase(jobType)) {
            return false;
        }
        if (experienceLevel != null && !job.getExperienceLevel().equalsIgnoreCase(experienceLevel)) {
            return false;
        }
        return true;
    }
    
    /**
     * Count occurrences of substring in string (case-insensitive)
     */
    private int countOccurrences(String text, String pattern) {
        int count = 0;
        int index = 0;
        while ((index = text.indexOf(pattern, index)) != -1) {
            count++;
            index += pattern.length();
        }
        return count;
    }
    
    /**
     * Extract keywords with normalizing (remove duplicates, convert to lowercase)
     */
    public List<String> extractAndNormalizeKeywords(String query) {
        if (query == null || query.isBlank()) return new ArrayList<>();
        
        return Arrays.stream(query.toLowerCase().split("\\s+"))
                .filter(keyword -> keyword.length() > 1)
                .distinct()
                .collect(Collectors.toList());
    }
}
