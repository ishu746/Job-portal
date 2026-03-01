import api from './api';

const jobService = {


  // Get all jobs (public)
  getAllJobs: (page = 0, size = 10) => api.get(`/jobs/public?page=${page}&size=${size}`),

  // Get stats for employer jobs
  getEmployerJobs: () => api.get('/jobs/employer/my-jobs'), // Returns [{job, totalApplications, activeJobs}]

  // Get applications for a job with jobseeker profiles
  getJobApplications: (jobId) => api.get(`/jobs/employer/${jobId}/applications`),

  // Update application status (selected/rejected/ongoing)
  updateApplicationStatus: (jobId, applicationId, status) =>
    api.post(`/jobs/employer/${jobId}/applications/${applicationId}/status`, { status }),

  // Job Seeker endpoints
  getMyApplications: () => api.get('/jobs/jobseeker/applications'),

  applyForJob: (jobId, applicationData) => api.post(`/jobs/${jobId}/apply`, applicationData),










  
  // Public job endpoints
  getAllJobs: (page = 0, size = 10) => {
    return api.get(`/jobs/public?page=${page}&size=${size}`);
  },

  getJobById: (id) => {
    return api.get(`/jobs/public/${id}`);
  },

  searchJobs: (searchTerm, page = 0, size = 10) => {
    return api.get(`/jobs/public/search?q=${searchTerm}&page=${page}&size=${size}`);
  },

  filterJobs: (filters, page = 0, size = 10) => {
    const params = new URLSearchParams({
      page,
      size,
      ...filters
    });
    return api.get(`/jobs/public/filter?${params}`);
  },

  // Employer endpoints
  getEmployerJobs: () => {
    return api.get('/jobs/employer/my-jobs');
  },

  createJob: (jobData) => {
    return api.post('/jobs/employer', jobData);
  },

  updateJob: (id, jobData) => {
    return api.put(`/jobs/employer/${id}`, jobData);
  },

  deleteJob: (id) => {
    return api.delete(`/jobs/employer/${id}`);
  },

  getJobApplications: (jobId) => {
    return api.get(`/jobs/employer/${jobId}/applications`);
  },

  // Job Seeker endpoints
  applyForJob: (jobId, applicationData) => {
    return api.post(`/jobs/${jobId}/apply`, applicationData);
  },

  getMyApplications: () => {
    return api.get('/jobs/jobseeker/applications');
  },

  withdrawApplication: (applicationId) => {
    return api.delete(`/jobs/jobseeker/applications/${applicationId}`);
  }
};

export default jobService;
