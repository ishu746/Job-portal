import api from './api';

const jobService = {










  
  // Public job endpoints
  getAllJobs: (page = 0, size = 10) => {
    return api.get(`/jobs/public?page=${page}&size=${size}`);
  },

  getJobById: (id) => {
    return api.get(`/jobs/public/${id}`);
  },

  // Legacy search (kept for backward compatibility)
  searchJobs: (searchTerm, page = 0, size = 10) => {
    return api.get(`/jobs/public/search?q=${searchTerm}&page=${page}&size=${size}`);
  },

  // 🆕 Intelligent search with relevance scoring
  intelligentSearch: (query, filters = {}, personalized = false) => {
    const endpoint = personalized
      ? '/jobs/search/intelligent/personalized'
      : '/jobs/search/intelligent';

    const params = new URLSearchParams({
      q: query,
      page: filters.page || 0,
      size: filters.size || 10,
    });

    if (filters.location) params.append('location', filters.location);
    if (filters.minSalary) params.append('minSalary', filters.minSalary);
    if (filters.maxSalary) params.append('maxSalary', filters.maxSalary);
    if (filters.jobType) params.append('jobType', filters.jobType);
    if (filters.experienceLevel) params.append('experienceLevel', filters.experienceLevel);

    return api.get(`${endpoint}?${params}`);
  },

  // 🆕 Get trending jobs
  getTrendingJobs: (page = 0, size = 10) => {
    return api.get('/jobs/trending', { params: { page, size } });
  },

  // 🆕 Get personalized recommendations
  getRecommendations: (page = 0, size = 10) => {
    return api.get('/jobs/recommended', { params: { page, size } });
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
  },

  // Update application status (for employers)
  updateApplicationStatus: (jobId, applicationId, status) => {
    return api.post(
      `/jobs/employer/${jobId}/applications/${applicationId}/status`,
      { status }
    );
  }
};

export default jobService;
