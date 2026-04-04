package com.jobportal.payload.request;

import jakarta.validation.constraints.NotBlank;

public class ApplicationRequest {
    
    @NotBlank(message = "Cover letter cannot be blank")
    private String coverLetter;
    
    public ApplicationRequest() {}
    
    public ApplicationRequest(String coverLetter) {
        this.coverLetter = coverLetter;
    }
    
    public String getCoverLetter() {
        return coverLetter;
    }
    
    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }
}
