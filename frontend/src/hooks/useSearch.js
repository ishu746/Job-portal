// hooks/useSearch.js
import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';

export const useSearch = (
  searchTerm,
  debounceDelay = 400,
  filters = {},
  personalized = false
) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // AbortController for cancelling previous requests
  const controllerRef = useRef(null);

  // Track latest query to avoid race condition
  const latestQueryRef = useRef("");
  
  // Track loading state timeout to prevent spinner flicker on fast responses
  const loadingTimeoutRef = useRef(null);

  /**
   * Perform API search
   */
  const performSearch = useCallback(async (query) => {
    if (!query || query.trim().length === 0) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      return;
    }

    // Save latest query
    latestQueryRef.current = query;

    // Cancel previous request
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    // Clear previous loading timeout
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }

    // Create new controller
    controllerRef.current = new AbortController();

    try {
      // Don't show loading spinner immediately - wait 300ms
      // If response arrives sooner, user won't see any flicker
      loadingTimeoutRef.current = setTimeout(() => {
        setLoading(true);
      }, 300);

      setError(null);
      setHasSearched(true);

      // Build query params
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

      const endpoint = personalized
        ? `/jobs/search/intelligent/personalized?${params}`
        : `/jobs/search/intelligent?${params}`;

      const response = await api.get(endpoint, {
        signal: controllerRef.current.signal,
      });

      // Ignore outdated responses
      if (latestQueryRef.current !== query) return;

      // Clear the loading timeout since we got response
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }

      // Handle both array and object response formats
      const jobsData = Array.isArray(response.data) 
        ? response.data 
        : (response.data.content || []);
      
      setResults(jobsData);
      setError(null);
      setLoading(false);

    } catch (err) {
      // Clear the loading timeout on error
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }

      // Ignore aborted requests
      if (err.name !== "CanceledError" && err.name !== "AbortError") {
        setError(err.message || 'Failed to fetch jobs');
        console.error('Search error:', err);
      }
      setLoading(false);
    }
  }, [personalized, filters]);

  /**
   * Debounce logic
   */
  useEffect(() => {
    const trimmedSearch = searchTerm.trim();

    const timeoutId = setTimeout(() => {
      performSearch(trimmedSearch);
    }, debounceDelay);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, debounceDelay, performSearch]);

  /**
   * Cleanup on unmount
   */
  useEffect(() => {
    return () => {
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, []);

  return {
    results,
    loading,
    error,
    hasSearched,
  };
};

export default useSearch;