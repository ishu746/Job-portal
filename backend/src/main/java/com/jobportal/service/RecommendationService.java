package com.jobportal.service;

import com.jobportal.model.Job;
import com.jobportal.model.JobApplication;
import com.jobportal.model.User;
import com.jobportal.payload.response.SearchResultResponse;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/**
 * Recommendation engine for personalized job suggestions
 * Strategies:
 * 1. Skill-based: Jobs matching user skills
 * 2. Location-based: Jobs in preferred location
 * 3. Similar applied: Jobs similar to ones they've applied for
 * 4. Trending: Popular jobs by views and applications
 */
@Service
public class RecommendationService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private JobRepository jobRepository;
    
    @Autowired
    private JobApplicationRepository jobApplicationRepository;
    
    @Autowired
    private SearchService searchService;
    
    /**
     * Get personalized recommendations for a user
     */
    public Page<SearchResultResponse> getRecommendations(String userId, Pageable pageable) {
        Optional<User> userOpt = userRepository.findById(userId);
        
        if (userOpt.isEmpty()) {
            return Page.empty();
        }
        
        User user = userOpt.get();
        List<SearchResultResponse> recommendations = new ArrayList<>();
        
        // Strategy 1: Skill-based recommendations
        List<SearchResultResponse> skillBasedJobs = getSkillBasedRecommendations(user, pageable);
        recommendations.addAll(skillBasedJobs);
        
        // Strategy 2: Similar to applied jobs
        List<SearchResultResponse> similarJobs = getSimilarToAppliedJobs(user, pageable);
        recommendations.addAll(similarJobs);
        
        // Remove duplicates by job ID
        Map<String, SearchResultResponse> uniqueJobs = new LinkedHashMap<>();
        for (SearchResultResponse job : recommendations) {
            uniqueJobs.putIfAbsent(job.getId(), job);
        }
        
        // If still need more recommendations, add trending jobs
        if (uniqueJobs.size() < pageable.getPageSize()) {
            List<SearchResultResponse> trending = getTrendingJobs(pageable);
            for (SearchResultResponse job : trending) {
                if (uniqueJobs.size() >= pageable.getPageSize()) break;
                uniqueJobs.putIfAbsent(job.getId(), job);
            }
        }
        
        List<SearchResultResponse> finalList = new ArrayList<>(uniqueJobs.values())
                .stream()
                .limit(pageable.getPageSize())
                .collect(Collectors.toList());
        
        return new PageImpl<>(finalList, pageable, finalList.size());
    }
    
    /**
     * Strategy 1: Skill-based recommendations
     * Match jobs with user's skills
     */
    private List<SearchResultResponse> getSkillBasedRecommendations(User user, Pageable pageable) {
        List<String> userSkills = user.getSkillsList();
        
        if (userSkills == null || userSkills.isEmpty()) {
            return new ArrayList<>();
        }
        
        // Find jobs that match user skills
        Page<Job> matchingJobs = jobRepository.findJobsBySkillsPageable(userSkills, pageable);
        
        // Score and return
        return matchingJobs.getContent().stream()
                .map(job -> scoreJobForRecommendation(job, userSkills, "skill_match"))
                .sorted((a, b) -> b.getRelevanceScore().compareTo(a.getRelevanceScore()))
                .limit(pageable.getPageSize())
                .collect(Collectors.toList());
    }
    
    /**
     * Strategy 2: Similar to previously applied jobs
     * Extract skills from applied jobs and recommend similar ones
     */
    private List<SearchResultResponse> getSimilarToAppliedJobs(User user, Pageable pageable) {
        // Find jobs user has applied to using userId
        Page<JobApplication> applications = jobApplicationRepository.findByUserId(user.getId(), pageable);
        
        if (applications.isEmpty()) {
            return new ArrayList<>();
        }
        
        // Extract skills from applied jobs
        Set<String> appliedJobSkills = new HashSet<>();
        appliedJobSkills.addAll(applications.getContent().stream()
                .map(JobApplication::getJobId)
                .flatMap(jobId -> {
                    Optional<Job> job = jobRepository.findById(jobId);
                    return job.stream()
                            .flatMap(j -> j.getSkills() != null ? j.getSkills().stream() : Stream.empty());
                })
                .collect(Collectors.toSet()));
        
        if (appliedJobSkills.isEmpty()) {
            return new ArrayList<>();
        }
        
        // Find jobs with similar skills
        List<Job> similarJobs = jobRepository.findJobsBySkills(new ArrayList<>(appliedJobSkills));
        
        // Filter out already applied jobs
        Set<String> appliedJobIds = applications.getContent().stream()
                .map(JobApplication::getJobId)
                .collect(Collectors.toSet());
        
        return similarJobs.stream()
                .filter(job -> !appliedJobIds.contains(job.getId()))
                .map(job -> scoreJobForRecommendation(job, new ArrayList<>(appliedJobSkills), "similar_applied"))
                .sorted((a, b) -> b.getRelevanceScore().compareTo(a.getRelevanceScore()))
                .limit(pageable.getPageSize())
                .collect(Collectors.toList());
    }
    
    /**
     * Strategy 3: Trending jobs
     * Popular jobs by views and application count
     */
    private List<SearchResultResponse> getTrendingJobs(Pageable pageable) {
        // Get top jobs by view count
        Page<Job> trendingJobs = jobRepository.findTrendingJobs(pageable);
        
        return trendingJobs.getContent().stream()
                .map(job -> {
                    SearchResultResponse result = new SearchResultResponse(job);
                    // Calculate trending score
                    double trendingScore = calculateTrendingScore(job);
                    result.setRelevanceScore(Math.min(100.0, trendingScore));
                    result.setMatchReason("Trending job - " + job.getViewCount() + " views");
                    return result;
                })
                .collect(Collectors.toList());
    }
    
    /**
     * Strategy 4: Recent jobs
     * Latest posted jobs
     */
    public Page<SearchResultResponse> getRecentJobs(Pageable pageable) {
        Page<Job> recentJobs = jobRepository.findByActiveTrueOrderByCreatedAtDesc(pageable);
        
        return recentJobs.map(job -> {
            SearchResultResponse result = new SearchResultResponse(job);
            result.setRelevanceScore(80.0);
            result.setMatchReason("Recently posted");
            return result;
        });
    }
    
    /**
     * Calculate trending score based on views and applications
     * Formula: (viewCount * 0.6) + (applicationCount * 0.4) with normalization
     */
    private double calculateTrendingScore(Job job) {
        long viewCount = job.getViewCount() != null ? job.getViewCount() : 0;
        long appCount = job.getApplicationCount() != null ? job.getApplicationCount() : 0;
        
        // Normalize and calculate
        double viewScore = Math.log(viewCount + 1) * 10;  // Logarithmic to avoid huge numbers
        double appScore = Math.log(appCount + 1) * 15;
        
        double score = (viewScore * 0.4) + (appScore * 0.6);
        return Math.min(100.0, score);
    }
    
    /**
     * Score a job for recommendation
     */
    private SearchResultResponse scoreJobForRecommendation(Job job, List<String> relevantSkills, String recommendationType) {
        SearchResultResponse result = new SearchResultResponse(job);
        
        // Calculate skill match
        double skillMatch = calculateSkillMatch(job.getSkills(), relevantSkills);
        result.setSkillMatchPercentage(skillMatch);
        result.setRelevanceScore(skillMatch);
        
        // Set matched skills
        List<String> matched = findMatchedSkills(job.getSkills(), relevantSkills);
        result.setMatchedSkills(matched);
        
        // Set reason
        result.setMatchReason("Recommended based on " + recommendationType.replace("_", " "));
        
        return result;
    }
    
    /**
     * Calculate skill match percentage
     */
    private double calculateSkillMatch(List<String> jobSkills, List<String> userSkills) {
        if (jobSkills == null || jobSkills.isEmpty()) return 0;
        if (userSkills == null || userSkills.isEmpty()) return 0;
        
        Set<String> jobSkillsLower = jobSkills.stream()
                .map(String::toLowerCase)
                .collect(Collectors.toSet());
        
        long matches = userSkills.stream()
                .filter(skill -> jobSkillsLower.contains(skill.toLowerCase()))
                .count();
        
        return (matches * 100.0) / jobSkills.size();
    }
    
    /**
     * Find matched skills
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
}
