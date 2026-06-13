import { useState, useEffect, useCallback } from 'react';

/**
 * Hook that fetches data from Supabase via a service function,
 * falling back to sample data if Supabase is not configured or the fetch fails.
 */
export function useSupabaseData(fetchFn, sampleData, deps = []) {
  const [data, setData] = useState(sampleData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const reload = useCallback(async () => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    if (!supabaseUrl || supabaseUrl === 'https://placeholder.supabase.co') {
      setData(sampleData);
      setIsLive(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      if (result && result.length > 0) {
        setData(result);
        setIsLive(true);
      } else {
        setData(sampleData);
        setIsLive(false);
      }
    } catch (err) {
      console.warn('Supabase fetch failed, using sample data:', err.message);
      setData(sampleData);
      setIsLive(false);
      setError(err.message);
    }
    setLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchFn, ...deps]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, isLive, reload };
}
