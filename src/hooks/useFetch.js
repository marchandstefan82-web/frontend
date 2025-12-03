/**
 * useFetch Hook
 * Generic hook for fetching data from API
 */

import { useState, useEffect, useCallback } from 'react';

/**
 * Fetch data from API with loading and error states
 * @param {Function} fetchFunction - API function to call
 * @param {Array} dependencies - Dependencies array for refetching
 * @param {boolean} immediate - Whether to fetch immediately on mount
 * @returns {object} { data, loading, error, refetch }
 */
export const useFetch = (fetchFunction, dependencies = [], immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetchFunction();
      
      // Handle different response structures
      if (response.data?.success) {
        setData(response.data.data);
      } else {
        setData(response.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to fetch data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [...dependencies, fetchData, immediate]);

  const refetch = useCallback(() => {
    return fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};

export default useFetch;

