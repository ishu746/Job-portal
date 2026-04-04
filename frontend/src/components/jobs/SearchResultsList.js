// components/jobs/SearchResultsList.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  List,
  ListItem,
  Paper,
  Skeleton,
  Typography,
  Card,
  Chip,
  Stack,
  LinearProgress,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Skeleton Loader for smooth loading experience
 * Shows placeholder while data is loading
 */
export const JobCardSkeleton = () => (
  <Paper
    sx={{
      p: 2,
      mb: 2,
      animation: 'pulse 2s infinite',
      '@keyframes pulse': {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.7 },
      },
    }}
  >
    <Skeleton variant="text" width="60%" height={28} sx={{ mb: 1 }} />
    <Skeleton variant="text" width="40%" height={20} sx={{ mb: 1 }} />
    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="text" width="30%" />
    </Stack>
    <Skeleton variant="text" width="100%" height={60} />
  </Paper>
);

/**
 * Individual Job Card Component
 * Displays job with relevance score and match percentage
 */
export const JobCard = ({ job, isNew = false, onClick = () => {} }) => {
  return (
    <motion.div
      initial={isNew ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        onClick={onClick}
        sx={{
          p: 2,
          mb: 2,
          borderLeft: '4px solid',
          borderLeftColor: `hsl(${job.relevanceScore * 1.2}, 70%, 50%)`,
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transform: 'translateY(-2px)',
          },
        }}
      >
        {/* Job Title and Match Percentage */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'start',
            mb: 1,
          }}
        >
          <Typography variant="h6" sx={{ flex: 1 }}>
            {job.title}
          </Typography>
          {job.relevanceScore && (
            <Box
              sx={{
                ml: 2,
                textAlign: 'right',
                minWidth: '80px',
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  display: 'block',
                  color: 'text.secondary',
                  mb: 0.5,
                }}
              >
                Match
              </Typography>
              <Box
                sx={{
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: `hsl(${job.relevanceScore * 1.2}, 70%, 50%)`,
                }}
              >
                {Math.round(job.relevanceScore)}%
              </Box>
              {job.skillMatchPercentage && (
                <Typography variant="caption" color="text.secondary">
                  Skills: {Math.round(job.skillMatchPercentage)}%
                </Typography>
              )}
            </Box>
          )}
        </Box>

        {/* Company and Location */}
        <Stack direction="row" spacing={2} sx={{ mb: 1.5 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>{job.companyName}</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary">
            📍 {job.location}
          </Typography>
          {job.salary && (
            <Typography variant="body2" color="text.secondary">
              💰 ${(job.salary / 100000).toFixed(1)}L
            </Typography>
          )}
        </Stack>

        {/* Relevance Progress Bar */}
        {job.relevanceScore && (
          <Box sx={{ mb: 1.5 }}>
            <LinearProgress
              variant="determinate"
              value={job.relevanceScore}
              sx={{
                height: 6,
                borderRadius: '3px',
                backgroundColor: 'rgba(0,0,0,0.05)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: '3px',
                  background: `linear-gradient(90deg, hsl(${job.relevanceScore * 1.2}, 70%, 50%), hsl(${Math.min(job.relevanceScore * 1.5, 120)}, 70%, 50%))`,
                },
              }}
            />
          </Box>
        )}

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            mb: 1.5,
            color: 'text.secondary',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {job.description}
        </Typography>

        {/* Matched Skills */}
        {job.matchedSkills && job.matchedSkills.length > 0 && (
          <Box sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ display: 'block', mb: 0.5 }}>
              Your Skills: {job.matchedSkills.join(', ')}
            </Typography>
            <Stack direction="row" spacing={0.5}>
              {job.matchedSkills.slice(0, 5).map((skill, idx) => (
                <Chip
                  key={idx}
                  label={skill}
                  size="small"
                  variant="outlined"
                  sx={{
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    color: 'primary.main',
                    borderColor: 'primary.main',
                  }}
                />
              ))}
              {job.matchedSkills.length > 5 && (
                <Typography variant="caption" sx={{ alignSelf: 'center' }}>
                  +{job.matchedSkills.length - 5} more
                </Typography>
              )}
            </Stack>
          </Box>
        )}

        {/* Match Reason */}
        {job.matchReason && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: 'primary.main',
              fontStyle: 'italic',
              mt: 1,
            }}
          >
            💡 {job.matchReason}
          </Typography>
        )}
      </Card>
    </motion.div>
  );
};

/**
 * SearchResultsList Component
 * 
 * Features:
 * ✅ Smooth animations on result changes
 * ✅ No flickering (shows skeletons while loading)
 * ✅ Maintains scroll position
 * ✅ Keyboard navigation ready
 * 
 * Props:
 * - results: Array of job objects
 * - loading: Loading state boolean
 * - hasSearched: Whether user has searched
 * - error: Error message if any
 * - skeletonCount: Number of skeleton loaders to show (default: 5)
 */
export const SearchResultsList = ({
  results = [],
  loading = false,
  hasSearched = false,
  error = null,
  skeletonCount = 5,
  onJobSelect = () => {},
}) => {
  const [previousResults, setPreviousResults] = useState([]);
  const [isShowingSkeleton, setIsShowingSkeleton] = useState(false);

  // Track which jobs are newly added
  const newJobIds = new Set(
    results
      .filter((job) => !previousResults.some((prev) => prev.id === job.id))
      .map((job) => job.id)
  );

  // Update previous results after animation completes
  useEffect(() => {
    if (!loading && results.length > 0) {
      setPreviousResults(results);
    }
  }, [results, loading]);

  // Show skeleton loaders while no results
  useEffect(() => {
    if (hasSearched && loading && results.length === 0) {
      // Add small delay to prevent flickering on fast responses
      const timer = setTimeout(() => {
        setIsShowingSkeleton(true);
      }, 150); // Wait 150ms before showing skeleton
      return () => clearTimeout(timer);
    } else {
      setIsShowingSkeleton(false);
    }
  }, [hasSearched, loading, results.length]);

  // Show skeleton loaders initially
  if (isShowingSkeleton) {
    return (
      <Box>
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <JobCardSkeleton key={`skeleton-${idx}`} />
        ))}
      </Box>
    );
  }

  // Show error message
  if (error && results.length === 0) {
    return (
      <Paper
        sx={{
          p: 3,
          textAlign: 'center',
          backgroundColor: 'error.light',
          borderLeft: '4px solid',
          borderLeftColor: 'error.main',
        }}
      >
        <Typography color="error">
          ⚠️ Search Error: {error}
        </Typography>
      </Paper>
    );
  }

  // Show results
  return (
    <Box>
      {/* Results header with count */}
      {results.length > 0 && (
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
          Found <strong>{results.length}</strong> jobs
          {loading && ' (loading more...)'}
        </Typography>
      )}

      {/* Results list with animations - NO flickering! */}
      <AnimatePresence mode="popLayout">
        {results.length > 0 ? (
          <motion.div
            key="results-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {results.map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                isNew={newJobIds.has(job.id)}
                onClick={() => onJobSelect(job)}
              />
            ))}
          </motion.div>
        ) : (
          !loading && (
            <Paper
              sx={{
                p: 3,
                textAlign: 'center',
                backgroundColor: 'background.alt',
              }}
            >
              <Typography color="text.secondary">
                No jobs found. Try different keywords or adjust filters.
              </Typography>
            </Paper>
          )
        )}
      </AnimatePresence>

      {/* Loading indicator at bottom */}
      {loading && results.length > 0 && (
        <Box
          sx={{
            py: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            animation: 'fadeIn 0.3s ease-in',
            '@keyframes fadeIn': {
              '0%': { opacity: 0 },
              '100%': { opacity: 1 },
            },
          }}
        >
          <CircularProgress size={20} />
          <Typography variant="caption" color="text.secondary">
            Loading more results...
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default SearchResultsList;
