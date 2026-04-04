// pages/Jobs.js (Updated/Complete Implementation)
import React, { useState, useCallback, useMemo } from 'react';
import {
  Container,
  Box,
  Paper,
  Grid,
  TextField,
  Button,
  Stack,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Collapse,
  IconButton,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import SearchBar from '../components/jobs/SearchBar';
import SearchResultsList from '../components/jobs/SearchResultsList';
import { useSearch } from '../hooks/useSearch';

/**
 * Jobs Page Component
 * 
 * Complete job search page with:
 * - Debounced search bar
 * - Advanced filters
 * - No-flicker results
 * - Smooth transitions
 * - Loading states
 */
export const Jobs = () => {
  // Search term state
  const [searchTerm, setSearchTerm] = useState('');

  // Filter states
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    experienceLevel: '',
    minSalary: '',
    maxSalary: '',
    page: 0,
    size: 10,
  });

  // UI states
  const [showFilters, setShowFilters] = useState(false);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Custom search hook
  const { results: searchResults, loading: searchLoading, error, hasSearched } = useSearch(
    searchTerm,
    400, // 400ms debounce delay
    filters,
    true // Use personalized search (requires auth)
  );

  // Update results when search results change
  React.useEffect(() => {
    setResults(searchResults);
  }, [searchResults]);

  // Update loading state
  React.useEffect(() => {
    setLoading(searchLoading);
  }, [searchLoading]);

  // Handle filter change
  const handleFilterChange = useCallback((filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
      page: 0, // Reset to first page on filter change
    }));
  }, []);

  // Reset all filters
  const handleResetFilters = useCallback(() => {
    setFilters({
      location: '',
      jobType: '',
      experienceLevel: '',
      minSalary: '',
      maxSalary: '',
      page: 0,
      size: 10,
    });
    setSearchTerm('');
  }, []);

  // Handle job card click
  const handleJobSelect = useCallback((job) => {
    // Navigate to job details page
    // window.location.href = `/jobs/${job.id}`;
    console.log('Selected job:', job);
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 'bold' }}>
          Find Your Perfect Job
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse through thousands of job opportunities and find the one that matches your skills
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Main Content - Search and Results */}
        <Grid item xs={12} md={9}>
          {/* Search Bar */}
          <Box sx={{ mb: 3 }}>
            <SearchBar
              onResultsChange={setResults}
              onLoadingChange={setLoading}
              personalized={true}
              debounceDelay={400}
              filters={filters}
            />
          </Box>

          {/* Results Info */}
          {hasSearched && (
            <Typography
              variant="body2"
              sx={{
                mb: 2,
                color: 'text.secondary',
                animation: 'fadeIn 0.3s ease-in',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0 },
                  '100%': { opacity: 1 },
                },
              }}
            >
              {results.length > 0
                ? `Showing ${results.length} relevant job${results.length !== 1 ? 's' : ''}`
                : loading
                ? 'Searching for the best matches...'
                : 'No jobs match your criteria'}
            </Typography>
          )}

          {/* Results List */}
          <SearchResultsList
            results={results}
            loading={loading}
            hasSearched={hasSearched}
            error={error}
            skeletonCount={5}
            onJobSelect={handleJobSelect}
          />
        </Grid>

        {/* Sidebar - Filters */}
        <Grid item xs={12} md={3}>
          {/* Filter Toggle Button (Mobile) */}
          <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterListIcon />}
              endIcon={showFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>
          </Box>

          {/* Filters Panel */}
          <Collapse in={showFilters || true} timeout={300}>
            <Paper sx={{ p: 3, position: { md: 'sticky' }, top: { md: 20 } }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Filters
              </Typography>

              {/* Location Filter */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Location</InputLabel>
                <Select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  label="Location"
                >
                  <MenuItem value="">All Locations</MenuItem>
                  <MenuItem value="New York">New York</MenuItem>
                  <MenuItem value="San Francisco">San Francisco</MenuItem>
                  <MenuItem value="London">London</MenuItem>
                  <MenuItem value="Remote">Remote</MenuItem>
                  <MenuItem value="Berlin">Berlin</MenuItem>
                  <MenuItem value="Pune">Pune</MenuItem>
                  <MenuItem value="Bangalore">Bangalore</MenuItem>
                </Select>
              </FormControl>

              {/* Job Type Filter */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Job Type</InputLabel>
                <Select
                  value={filters.jobType}
                  onChange={(e) => handleFilterChange('jobType', e.target.value)}
                  label="Job Type"
                >
                  <MenuItem value="">All Types</MenuItem>
                  <MenuItem value="Full-time">Full-time</MenuItem>
                  <MenuItem value="Part-time">Part-time</MenuItem>
                  <MenuItem value="Contract">Contract</MenuItem>
                  <MenuItem value="Internship">Internship</MenuItem>
                </Select>
              </FormControl>

              {/* Experience Level Filter */}
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Experience Level</InputLabel>
                <Select
                  value={filters.experienceLevel}
                  onChange={(e) => handleFilterChange('experienceLevel', e.target.value)}
                  label="Experience Level"
                >
                  <MenuItem value="">All Levels</MenuItem>
                  <MenuItem value="Entry">Entry Level</MenuItem>
                  <MenuItem value="Mid">Mid Level</MenuItem>
                  <MenuItem value="Senior">Senior</MenuItem>
                  <MenuItem value="Lead">Lead/Manager</MenuItem>
                </Select>
              </FormControl>

              {/* Salary Range */}
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                Salary Range
              </Typography>

              <TextField
                fullWidth
                type="number"
                label="Min Salary"
                value={filters.minSalary}
                onChange={(e) => handleFilterChange('minSalary', e.target.value)}
                InputProps={{
                  startAdornment: '$',
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                type="number"
                label="Max Salary"
                value={filters.maxSalary}
                onChange={(e) => handleFilterChange('maxSalary', e.target.value)}
                InputProps={{
                  startAdornment: '$',
                }}
                sx={{ mb: 3 }}
              />

              {/* Reset Button */}
              <Button
                fullWidth
                variant="contained"
                color="secondary"
                onClick={handleResetFilters}
              >
                Reset Filters
              </Button>
            </Paper>
          </Collapse>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Jobs;
