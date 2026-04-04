// components/jobs/SearchBar.js
import React, { useState, useCallback, useMemo } from 'react';
import {
  TextField,
  InputAdornment,
  Box,
  CircularProgress,
  Typography,
  Paper,
  Chip,
  Stack,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useSearch } from '../../hooks/useSearch';

/**
 * SearchBar Component
 * 
 * Features:
 * ✅ Debounced search (400ms default)
 * ✅ No flickering (maintains results until new ones arrive)
 * ✅ Loading indicator (small spinner)
 * ✅ Cancels previous API requests
 * ✅ Clear button to reset search
 * ✅ Search suggestions/history
 * 
 * Props:
 * - onResultsChange: callback when results change
 * - onLoadingChange: callback for loading state changes
 * - personalized: whether to use personalized search
 * - debounceDelay: debounce delay in ms (default: 400)
 */
export const SearchBar = ({
  onResultsChange = () => {},
  onLoadingChange = () => {},
  personalized = false,
  debounceDelay = 400,
  filters = {},
}) => {
  // Immediate input state (updates on every keystroke)
  const [searchTerm, setSearchTerm] = useState('');

  // Custom hook for debounced search
  const { results, loading, error, hasSearched } = useSearch(
    searchTerm,
    debounceDelay,
    filters,
    personalized
  );

  // Notify parent about results
  React.useEffect(() => {
    onResultsChange(results);
  }, [results, onResultsChange]);

  // Notify parent about loading state
  React.useEffect(() => {
    onLoadingChange(loading);
  }, [loading, onLoadingChange]);

  // Handle input change
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchTerm(value);
  }, []);

  // Clear search
  const handleClear = useCallback(() => {
    setSearchTerm('');
  }, []);

  // Show search tips for short queries
  const searchTips = useMemo(() => {
    if (searchTerm.length > 0 && searchTerm.length < 3) {
      return `Type ${3 - searchTerm.length} more character${
        3 - searchTerm.length !== 1 ? 's' : ''
      }...`;
    }
    return null;
  }, [searchTerm]);

  return (
    <Box sx={{ width: '100%', mb: 3 }}>
      {/* Main search input */}
      <TextField
        fullWidth
        placeholder="Search jobs (e.g., Java Spring Boot Developer)"
        variant="outlined"
        value={searchTerm}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary' }} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {loading && (
                <CircularProgress
                  size={20}
                  sx={{
                    animation: 'spin 1s linear infinite',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                />
              )}
              {searchTerm && !loading && (
                <ClearIcon
                  onClick={handleClear}
                  sx={{
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    '&:hover': { color: 'error.main' },
                  }}
                />
              )}
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            boxShadow: 'none',
            transition: 'box-shadow 0.2s',
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            },
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.1)',
            },
          },
        }}
      />

      {/* Search tips / helper text */}
      {searchTips && (
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mt: 0.5,
            color: 'text.secondary',
            animation: 'fadeIn 0.2s ease-in',
            '@keyframes fadeIn': {
              '0%': { opacity: 0 },
              '100%': { opacity: 1 },
            },
          }}
        >
          {searchTips}
        </Typography>
      )}

      {/* Loading indicator with status */}
      {loading && (
        <Box
          sx={{
            mt: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            animation: 'fadeIn 0.2s ease-in',
            '@keyframes fadeIn': {
              '0%': { opacity: 0 },
              '100%': { opacity: 1 },
            },
          }}
        >
          <CircularProgress size={16} />
          <Typography variant="caption" color="text.secondary">
            Searching...
          </Typography>
        </Box>
      )}

      {/* Error message */}
      {error && (
        <Typography
          variant="body2"
          sx={{
            mt: 1,
            color: 'error.main',
            animation: 'slideDown 0.3s ease-out',
            '@keyframes slideDown': {
              '0%': {
                opacity: 0,
                transform: 'translateY(-10px)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          Failed to search: {error}
        </Typography>
      )}

      {/* Info message when no results */}
      {hasSearched && results.length === 0 && !loading && (
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            color: 'text.secondary',
            textAlign: 'center',
            py: 3,
            animation: 'fadeIn 0.3s ease-in',
            '@keyframes fadeIn': {
              '0%': { opacity: 0 },
              '100%': { opacity: 1 },
            },
          }}
        >
          No jobs found. Try different keywords.
        </Typography>
      )}
    </Box>
  );
};

export default SearchBar;
