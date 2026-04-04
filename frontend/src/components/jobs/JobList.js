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
  Badge,
  Divider,
  Tooltip
} from '@mui/material';
import {
  LocationOn,
  Work,
  AttachMoney,
  BookmarkBorder,
  Bookmark,
  ExpandMore,
  ViewAgenda,
  ViewModule,
  TrendingUp,
  AccessTime,
  Users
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
    <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
      {/* Header Section */}
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Box
            sx={{
              width: 5,
              height: 32,
              background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
              borderRadius: 1
            }}
          />
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontSize: { xs: '2rem', md: '3rem' }
            }}
          >
            Find Your Dream Job
          </Typography>
        </Box>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            fontWeight: 400,
            ml: 7.25
          }}
        >
          {pagination.totalElements} {pagination.totalElements === 1 ? 'opportunity' : 'opportunities'} waiting for you
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Sidebar Filters - Modern Card Design */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              position: 'sticky',
              top: 100,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              borderRadius: 3
            }}
          >
            <CardContent>
              {/* Filter Header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: 3,
                  pb: 2,
                  borderBottom: '2px solid',
                  borderColor: 'divider'
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    fontSize: '1.1rem'
                  }}
                >
                  Filter Jobs
                </Typography>
                {activeFiltersCount > 0 && (
                  <Chip
                    label={activeFiltersCount}
                    color="primary"
                    size="small"
                    sx={{ fontWeight: 700, px: 1 }}
                  />
                )}
              </Box>

              {/* Search in Sidebar */}
              <Box sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  variant="outlined"
                  sx={{
                    mb: 1.5,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(6, 182, 212, 0.1)'
                      }
                    }
                  }}
                />
                <Button
                  fullWidth
                  variant="contained"
                  size="small"
                  onClick={handleSearch}
                  sx={{
                    background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                    borderRadius: 2,
                    fontWeight: 600,
                    textTransform: 'none',
                    py: 1,
                    '&:hover': {
                      boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  Search
                </Button>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Filter Controls */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {/* Location */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                    Location
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      name="location"
                      value={filters.location}
                      onChange={handleFilterChange}
                      sx={{
                        borderRadius: 2,
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.1)'
                        }
                      }}
                    >
                      <MenuItem value="">All Locations</MenuItem>
                      <MenuItem value="New York">📍 New York</MenuItem>
                      <MenuItem value="San Francisco">📍 San Francisco</MenuItem>
                      <MenuItem value="London">📍 London</MenuItem>
                      <MenuItem value="Remote">🌐 Remote</MenuItem>
                      <MenuItem value="Berlin">📍 Berlin</MenuItem>
                      <MenuItem value="Singapore">📍 Singapore</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                {/* Job Type */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                    Job Type
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      name="jobType"
                      value={filters.jobType}
                      onChange={handleFilterChange}
                      sx={{
                        borderRadius: 2,
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.1)'
                        }
                      }}
                    >
                      <MenuItem value="">All Types</MenuItem>
                      <MenuItem value="Full-time">💼 Full-time</MenuItem>
                      <MenuItem value="Part-time">⏱️ Part-time</MenuItem>
                      <MenuItem value="Contract">📋 Contract</MenuItem>
                      <MenuItem value="Internship">🎓 Internship</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                {/* Experience Level */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'text.primary' }}>
                    Experience Level
                  </Typography>
                  <FormControl fullWidth size="small">
                    <Select
                      name="experienceLevel"
                      value={filters.experienceLevel}
                      onChange={handleFilterChange}
                      sx={{
                        borderRadius: 2,
                        '&:hover': {
                          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.1)'
                        }
                      }}
                    >
                      <MenuItem value="">All Levels</MenuItem>
                      <MenuItem value="Entry">🌱 Entry Level</MenuItem>
                      <MenuItem value="Mid">📈 Mid Level</MenuItem>
                      <MenuItem value="Senior">⭐ Senior Level</MenuItem>
                      <MenuItem value="Lead">👑 Lead/Manager</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                {/* Salary Range */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                    Salary Range
                  </Typography>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: 'rgba(6, 182, 212, 0.05)',
                      borderRadius: 2,
                      border: '1px solid rgba(6, 182, 212, 0.1)'
                    }}
                  >
                    <Slider
                      value={filters.salaryRange}
                      onChange={handleSalaryChange}
                      min={0}
                      max={200000}
                      step={10000}
                      valueLabelDisplay="auto"
                      valueLabelFormat={(value) => `$${(value / 1000).toFixed(0)}k`}
                      sx={{
                        color: 'primary.main',
                        '& .MuiSlider-thumb': {
                          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)',
                          '&:hover': {
                            boxShadow: '0 6px 16px rgba(6, 182, 212, 0.4)'
                          }
                        }
                      }}
                    />
                    <Typography variant="caption" sx={{ fontWeight: 700, mt: 2, display: 'block', color: 'primary.main' }}>
                      ${(filters.salaryRange[0] / 1000).toFixed(0)}k - ${(filters.salaryRange[1] / 1000).toFixed(0)}k
                    </Typography>
                  </Box>
                </Box>

                {/* Clear Filters Button */}
                <Button
                  fullWidth
                  variant="outlined"
                  size="small"
                  onClick={() => {
                    setFilters({ location: '', jobType: '', experienceLevel: '', salaryRange: [0, 100000] });
                    setSearchTerm('');
                  }}
                  sx={{
                    mt: 2,
                    borderColor: 'divider',
                    borderRadius: 2,
                    fontWeight: 600,
                    textTransform: 'none',
                    color: 'text.secondary',
                    '&:hover': {
                      borderColor: 'primary.main',
                      color: 'primary.main',
                      bgcolor: 'rgba(6, 182, 212, 0.05)'
                    }
                  }}
                >
                  Clear All Filters
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Job Listings */}
        <Grid item xs={12} md={9}>
          {/* Top Bar with View Toggle */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 3,
              pb: 2,
              borderBottom: '2px solid',
              borderColor: 'divider'
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 600,
                color: 'text.secondary'
              }}
            >
              Showing {jobs.length} {jobs.length === 1 ? 'result' : 'results'}
            </Typography>

            {/* View Toggle */}
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              size="small"
              sx={{
                '& .MuiToggleButton-root': {
                  borderRadius: 2,
                  border: '2px solid',
                  borderColor: 'divider',
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderColor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.dark'
                    }
                  }
                }
              }}
            >
              <ToggleButton value="list" title="List View">
                <ViewAgenda />
              </ToggleButton>
              <ToggleButton value="grid" title="Grid View">
                <ViewModule />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Jobs Display */}
          <Grid container spacing={3}>
            {jobs.map((job) => (
              <Grid item xs={12} key={job.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 4,
                      background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease'
                    },
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(6, 182, 212, 0.15)',
                      transform: 'translateY(-4px)',
                      '&::before': {
                        opacity: 1
                      }
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
                      {/* Company Avatar */}
                      <Avatar
                        sx={{
                          width: 72,
                          height: 72,
                          bgcolor: 'primary.main',
                          fontWeight: 800,
                          fontSize: 22,
                          flexShrink: 0,
                          boxShadow: '0 4px 12px rgba(6, 182, 212, 0.2)'
                        }}
                      >
                        {job.companyName
                          ? job.companyName
                              .split(' ')
                              .map((s) => s.charAt(0))
                              .slice(0, 2)
                              .join('')
                          : 'Co'}
                      </Avatar>

                      {/* Job Details */}
                      <Box sx={{ flex: 1 }}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: 2,
                            mb: 1
                          }}
                        >
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              variant="h6"
                              component="h3"
                              sx={{
                                fontWeight: 800,
                                fontSize: '1.15rem',
                                mb: 0.5,
                                color: 'text.primary'
                              }}
                            >
                              {job.title}
                            </Typography>
                            <Typography
                              variant="subtitle2"
                              sx={{
                                fontWeight: 600,
                                color: 'primary.main'
                              }}
                            >
                              {job.companyName}
                            </Typography>
                          </Box>

                          {/* Save Button */}
                          <Tooltip title={isJobSaved(job.id) ? 'Remove from saved' : 'Save this job'}>
                            <IconButton
                              onClick={() => toggleSaveJob(job.id)}
                              sx={{
                                p: 1,
                                color: isJobSaved(job.id) ? 'primary.main' : 'text.secondary',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  transform: 'scale(1.1)',
                                  color: 'primary.main'
                                }
                              }}
                            >
                              {isJobSaved(job.id) ? (
                                <Bookmark sx={{ fontSize: 24 }} />
                              ) : (
                                <BookmarkBorder sx={{ fontSize: 24 }} />
                              )}
                            </IconButton>
                          </Tooltip>
                        </Box>

                        {/* Job Meta Information */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 2.5,
                            mb: 2,
                            py: 1.5
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              color: 'text.secondary',
                              gap: 0.75
                            }}
                          >
                            <LocationOn sx={{ fontSize: 18, color: 'primary.main' }} />
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {job.location}
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              color: 'text.secondary',
                              gap: 0.75
                            }}
                          >
                            <Work sx={{ fontSize: 18, color: 'secondary.main' }} />
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {job.jobType}
                            </Typography>
                          </Box>

                          {job.salary && (
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                color: 'success.main',
                                fontWeight: 700,
                                gap: 0.75
                              }}
                            >
                              <AttachMoney sx={{ fontSize: 18 }} />
                              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                ${job.salary.toLocaleString()}
                              </Typography>
                            </Box>
                          )}
                        </Box>

                        {/* Job Description */}
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            mb: 2,
                            lineHeight: 1.7,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}
                        >
                          {job.description
                            ? job.description.substring(0, 200)
                            : 'No description available'}
                          {job.description && job.description.length > 200 ? '...' : ''}
                        </Typography>

                        {/* Skills Chips */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 1,
                            mb: 2
                          }}
                        >
                          {job.skills?.slice(0, 5).map((skill, index) => (
                            <Chip
                              key={index}
                              label={skill}
                              size="small"
                              sx={{
                                fontWeight: 600,
                                background: 'linear-gradient(90deg, rgba(6, 182, 212, 0.1) 0%, rgba(255, 122, 0, 0.1) 100%)',
                                color: 'primary.main',
                                border: '1px solid',
                                borderColor: 'primary.main',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                                  color: 'white',
                                  borderColor: 'primary.main'
                                }
                              }}
                            />
                          ))}
                          {job.skills?.length > 5 && (
                            <Chip
                              label={`+${job.skills.length - 5} more`}
                              size="small"
                              variant="outlined"
                              sx={{
                                fontWeight: 600,
                                borderColor: 'divider',
                                color: 'text.secondary'
                              }}
                            />
                          )}
                        </Box>

                        {/* Footer with Posted Date and Apply Button */}
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            pt: 2,
                            borderTop: '1px solid',
                            borderColor: 'divider'
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 0.75,
                              color: 'text.secondary'
                            }}
                          >
                            <AccessTime sx={{ fontSize: 16 }} />
                            <Typography variant="caption" sx={{ fontWeight: 500 }}>
                              Posted {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'recently'}
                            </Typography>
                          </Box>

                          <Button
                            component={Link}
                            to={`/jobs/${job.id}`}
                            variant="contained"
                            size="small"
                            sx={{
                              background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                              borderRadius: 2,
                              fontWeight: 700,
                              textTransform: 'none',
                              px: 3,
                              py: 1,
                              '&:hover': {
                                boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                                transform: 'translateY(-2px)'
                              }
                            }}
                          >
                            Apply Now
                          </Button>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* No Results State */}
          {jobs.length === 0 && (
            <Paper
              sx={{
                textAlign: 'center',
                py: 8,
                px: 4,
                borderRadius: 3,
                background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05) 0%, rgba(255, 122, 0, 0.05) 100%)',
                border: '2px dashed',
                borderColor: 'divider'
              }}
            >
              <Work
                sx={{
                  fontSize: 80,
                  color: 'text.disabled',
                  mb: 2,
                  opacity: 0.5
                }}
              />
              <Typography
                variant="h5"
                color="text.secondary"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  mb: 1
                }}
              >
                No jobs found
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mb: 4,
                  fontSize: '0.95rem'
                }}
              >
                Try adjusting your search criteria or filters to find more opportunities. We're adding new jobs daily!
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                    borderRadius: 2,
                    fontWeight: 700,
                    textTransform: 'none',
                    px: 3
                  }}
                  onClick={() => {
                    setFilters({
                      location: '',
                      jobType: '',
                      experienceLevel: '',
                      salaryRange: [0, 100000]
                    });
                    setSearchTerm('');
                  }}
                >
                  Clear All Filters
                </Button>
                <Button
                  variant="outlined"
                  sx={{
                    borderRadius: 2,
                    fontWeight: 700,
                    textTransform: 'none',
                    borderColor: 'primary.main',
                    color: 'primary.main',
                    px: 3,
                    '&:hover': {
                      bgcolor: 'rgba(6, 182, 212, 0.05)'
                    }
                  }}
                >
                  View All Jobs
                </Button>
              </Box>
            </Paper>
          )}

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                mt: 6,
                mb: 2
              }}
            >
              <Pagination
                count={pagination.totalPages}
                page={pagination.page + 1}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
                sx={{
                  '& .MuiPaginationItem-page': {
                    borderRadius: 2,
                    fontWeight: 600,
                    '&.Mui-selected': {
                      background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                      color: 'white'
                    }
                  },
                  '& .MuiPaginationItem-icon': {
                    fontSize: '1.3rem'
                  }
                }}
              />
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default JobList;
