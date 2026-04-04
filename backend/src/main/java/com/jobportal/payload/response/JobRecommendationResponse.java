package com.jobportal.payload.response;

import java.util.List;

/**
 * Response DTO for job recommendations
 */
public class JobRecommendationResponse {
    private List<SearchResultResponse> recommendedJobs;
    private String recommendationType; // "skill_match", "trending", "similar_applied", "recent"
    private Integer totalCount;
    private Integer pageNumber;
    private Integer pageSize;
    
    public JobRecommendationResponse() {}
    
    public JobRecommendationResponse(List<SearchResultResponse> jobs, String type, int total, int page, int size) {
        this.recommendedJobs = jobs;
        this.recommendationType = type;
        this.totalCount = total;
        this.pageNumber = page;
        this.pageSize = size;
    }
    
    // Getters & Setters
    public List<SearchResultResponse> getRecommendedJobs() { return recommendedJobs; }
    public void setRecommendedJobs(List<SearchResultResponse> recommendedJobs) { this.recommendedJobs = recommendedJobs; }
    
    public String getRecommendationType() { return recommendationType; }
    public void setRecommendationType(String recommendationType) { this.recommendationType = recommendationType; }
    
    public Integer getTotalCount() { return totalCount; }
    public void setTotalCount(Integer totalCount) { this.totalCount = totalCount; }
    
    public Integer getPageNumber() { return pageNumber; }
    public void setPageNumber(Integer pageNumber) { this.pageNumber = pageNumber; }
    
    public Integer getPageSize() { return pageSize; }
    public void setPageSize(Integer pageSize) { this.pageSize = pageSize; }
}
