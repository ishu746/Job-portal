import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Pagination,
  Paper,
  Slider,
  Collapse,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Badge
} from '@mui/material';
import {
  LocationOn,
  Work,
  AttachMoney,
  BookmarkBorder,
  Bookmark,
  ExpandMore,
  ViewAgenda,
  ViewModule
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import jobService from '../../services/jobService';
import LoadingSpinner from '../common/LoadingSpinner';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savedJobs') || '[]');
    } catch {
      return [];
    }
  });
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    experienceLevel: '',
    salaryRange: [0, 100000]
  });
  const [expandedFilters, setExpandedFilters] = useState(false);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0
  });

  useEffect(() => {
    fetchJobs();
  }, [pagination.page, searchTerm, filters]);

  // Sync searchTerm with URL query param `search` (so Home -> /jobs?search=... works)
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('search') || '';
    // Only update if different to avoid resetting during typing
    if (q !== searchTerm) {
      setSearchTerm(q);
      setPagination(prev => ({ ...prev, page: 0 }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      let response;

      if (searchTerm) {
        response = await jobService.searchJobs(searchTerm, pagination.page, pagination.size);
      } else if (Object.values(filters).some(filter => filter !== '' && filter !== 0 && !Array.isArray(filter))) {
        response = await jobService.filterJobs(filters, pagination.page, pagination.size);
      } else {
        response = await jobService.getAllJobs(pagination.page, pagination.size);
      }

      setJobs(response.data.content || response.data);
      setPagination(prev => ({
        ...prev,
        totalPages: response.data.totalPages || 0,
        totalElements: response.data.totalElements || response.data.length
      }));
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, page: 0 }));
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
    setPagination(prev => ({ ...prev, page: 0 }));
  };

  const handleSalaryChange = (e, newValue) => {
    setFilters({
      ...filters,
      salaryRange: newValue
    });
  };

  const handlePageChange = (event, value) => {
    setPagination(prev => ({ ...prev, page: value - 1 }));
    window.scrollTo(0, 0);
  };

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const isJobSaved = (jobId) => savedJobs.includes(jobId);

  const activeFiltersCount = Object.values(filters).filter(f => f !== '' && f !== 0 && !Array.isArray(f)).length;

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          Browse Jobs
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
          {pagination.totalElements} opportunities available
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Sidebar Filters */}
        <Grid item xs={12} md={3}>
          <Card sx={{ position: 'sticky', top: 100 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Filters
                </Typography>
                <Badge badgeContent={activeFiltersCount} color="primary">
                  <Box />
                </Badge>
              </Box>

              {/* Search in Sidebar */}
              <Box sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Job title, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{ mb: 1 }}
                />
                <Button fullWidth variant="outlined" size="small" onClick={handleSearch}>
                  Search
                </Button>
              </Box>

              {/* Collapsible Filters */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Location */}
                <FormControl fullWidth size="small">
                  <InputLabel>Location</InputLabel>
                  <Select
                    name="location"
                    value={filters.location}
                    label="Location"
                    onChange={handleFilterChange}
                  >
                    <MenuItem value="">All Locations</MenuItem>
                    <MenuItem value="New York">New York</MenuItem>
                    <MenuItem value="San Francisco">San Francisco</MenuItem>
                    <MenuItem value="London">London</MenuItem>
                    <MenuItem value="Remote">Remote</MenuItem>
                    <MenuItem value="Berlin">Berlin</MenuItem>
                    <MenuItem value="Singapore">Singapore</MenuItem>
                  </Select>
                </FormControl>

                {/* Job Type */}
                <FormControl fullWidth size="small">
                  <InputLabel>Job Type</InputLabel>
                  <Select
                    name="jobType"
                    value={filters.jobType}
                    label="Job Type"
                    onChange={handleFilterChange}
                  >
                    <MenuItem value="">All Types</MenuItem>
                    <MenuItem value="Full-time">Full-time</MenuItem>
                    <MenuItem value="Part-time">Part-time</MenuItem>
                    <MenuItem value="Contract">Contract</MenuItem>
                    <MenuItem value="Internship">Internship</MenuItem>
                  </Select>
                </FormControl>

                {/* Experience Level */}
                <FormControl fullWidth size="small">
                  <InputLabel>Experience</InputLabel>
                  <Select
                    name="experienceLevel"
                    value={filters.experienceLevel}
                    label="Experience"
                    onChange={handleFilterChange}
                  >
                    <MenuItem value="">All Levels</MenuItem>
                    <MenuItem value="Entry">Entry Level</MenuItem>
                    <MenuItem value="Mid">Mid Level</MenuItem>
                    <MenuItem value="Senior">Senior Level</MenuItem>
                    <MenuItem value="Lead">Lead/Manager</MenuItem>
                  </Select>
                </FormControl>

                {/* Salary Range */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Salary Range
                  </Typography>
                  <Slider
                    value={filters.salaryRange}
                    onChange={handleSalaryChange}
                    min={0}
                    max={200000}
                    step={10000}
                    valueLabelDisplay="auto"
                    valueLabelFormat={(value) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Typography variant="caption" color="text.secondary">
                    ${(filters.salaryRange[0] / 1000).toFixed(0)}k - ${(filters.salaryRange[1] / 1000).toFixed(0)}k
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setFilters({ location: '', jobType: '', experienceLevel: '', salaryRange: [0, 100000] });
                    setSearchTerm('');
                  }}
                  sx={{ mt: 2 }}
                >
                  Clear All Filters
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Job Listings */}
        <Grid item xs={12} md={9}>
          {/* View Toggle */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => setViewMode(newMode)}
              size="small"
            >
              <ToggleButton value="list">
                <ViewAgenda />
              </ToggleButton>
              <ToggleButton value="grid">
                <ViewModule />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Jobs Display */}
          <Grid container spacing={2}>
            {jobs.map((job) => (
              <Grid item xs={12} key={job.id} sx={{ display: viewMode === 'grid' ? 'block' : 'auto' }}>
                <Card
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
                      transform: 'translateY(-2px)'
                    },
                    height: viewMode === 'grid' ? '100%' : 'auto',
                    p: 1
                  }}
                >
                  <CardContent>
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <Avatar sx={{ width: 68, height: 68, bgcolor: 'primary.light', fontWeight: 700, fontSize: 20 }}>
                        {job.companyName ? job.companyName.split(' ').map(s=>s.charAt(0)).slice(0,2).join('') : 'Co'}
                      </Avatar>

                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 0.5 }}>
                          {job.title}
                        </Typography>
                        <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                          {job.companyName}
                        </Typography>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                            <LocationOn sx={{ fontSize: 18, mr: 0.5 }} />
                            <Typography variant="body2">{job.location}</Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                            <Work sx={{ fontSize: 18, mr: 0.5 }} />
                            <Typography variant="body2">{job.jobType}</Typography>
                          </Box>
                          {job.salary && (
                            <Box sx={{ display: 'flex', alignItems: 'center', color: 'success.main', fontWeight: 600 }}>
                              <AttachMoney sx={{ fontSize: 18, mr: 0.5 }} />
                              <Typography variant="body2">${job.salary.toLocaleString()}</Typography>
                            </Box>
                          )}
                        </Box>

                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.6 }}>
                          {job.description?.substring(0, 160)}{job.description && job.description.length > 160 ? '...' : ''}
                        </Typography>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {job.skills?.slice(0, 4).map((skill, index) => (
                            <Chip
                              key={index}
                              label={skill}
                              size="small"
                              color="primary"
                              variant="filled"
                              sx={{ fontWeight: 600 }}
                            />
                          ))}
                          {job.skills?.length > 4 && (
                            <Chip
                              label={`+${job.skills.length - 4}`}
                              size="small"
                              color="primary"
                              variant="outlined"
                              sx={{ fontWeight: 600 }}
                            />
                          )}
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                        <IconButton
                          onClick={() => toggleSaveJob(job.id)}
                          sx={{ p: 0.5 }}
                        >
                          {isJobSaved(job.id) ? (
                            <Bookmark sx={{ color: 'primary.main' }} />
                          ) : (
                            <BookmarkBorder />
                          )}
                        </IconButton>

                        <Button size="small" variant="contained" sx={{ mt: 1, bgcolor: 'primary.main', px: 2 }} component={Link} to={`/jobs/${job.id}`}>
                          Apply Now
                        </Button>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'text.secondary', borderTop: '1px solid', borderColor: 'divider', pt: 2, mt: 2 }}>
                      <Typography variant="caption">
                        Posted {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : ''}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* No Results */}
          {jobs.length === 0 && (
            <Paper sx={{ textAlign: 'center', py: 6 }}>
              <Work sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No jobs found matching your criteria
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Try adjusting your filters or search terms
              </Typography>
              <Button variant="outlined" onClick={() => {
                setFilters({ location: '', jobType: '', experienceLevel: '', salaryRange: [0, 100000] });
                setSearchTerm('');
              }}>
                Clear Filters
              </Button>
            </Paper>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={pagination.totalPages}
                page={pagination.page + 1}
                onChange={handlePageChange}
                color="primary"
                size="large"
              />
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default JobList;
