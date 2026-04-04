package com.jobportal.payload.response;

import com.jobportal.model.Job;
import java.util.List;

/**
 * Response DTO for search results with relevance scoring
 */
public class SearchResultResponse {
    private String id;
    private String title;
    private String description;
    private String location;
    private String jobType;
    private Double salary;
    private String salaryRange;
    private List<String> skills;
    private String experienceLevel;
    private String companyName;
    
    // Search relevance fields
    private Double relevanceScore;      // 0-100: Overall relevance score
    private Double skillMatchPercentage; // 0-100: % of user skills matching job
    private List<String> matchedSkills;  // Skills that matched
    private String matchReason;          // Why this job was recommended
    
    public SearchResultResponse() {}
    
    public SearchResultResponse(Job job) {
        this.id = job.getId();
        this.title = job.getTitle();
        this.description = job.getDescription();
        this.location = job.getLocation();
        this.jobType = job.getJobType();
        this.salary = job.getSalary();
        this.salaryRange = job.getSalaryRange();
        this.skills = job.getSkills();
        this.experienceLevel = job.getExperienceLevel();
        this.companyName = job.getCompanyName();
    }
    
    // Getters & Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getJobType() { return jobType; }
    public void setJobType(String jobType) { this.jobType = jobType; }
    
    public Double getSalary() { return salary; }
    public void setSalary(Double salary) { this.salary = salary; }
    
    public String getSalaryRange() { return salaryRange; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
    
    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    
    public String getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(String experienceLevel) { this.experienceLevel = experienceLevel; }
    
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }
    
    public Double getRelevanceScore() { return relevanceScore; }
    public void setRelevanceScore(Double relevanceScore) { this.relevanceScore = relevanceScore; }
    
    public Double getSkillMatchPercentage() { return skillMatchPercentage; }
    public void setSkillMatchPercentage(Double skillMatchPercentage) { this.skillMatchPercentage = skillMatchPercentage; }
    
    public List<String> getMatchedSkills() { return matchedSkills; }
    public void setMatchedSkills(List<String> matchedSkills) { this.matchedSkills = matchedSkills; }
    
    public String getMatchReason() { return matchReason; }
    public void setMatchReason(String matchReason) { this.matchReason = matchReason; }
}
