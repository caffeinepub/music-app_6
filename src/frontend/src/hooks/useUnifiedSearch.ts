import { useState, useCallback } from 'react';
import { searchYouTube } from '../services/youtubeService';
import { useRecordSearch } from './useQueries';
import type { UnifiedSearchResult } from '../types/search';

export function useUnifiedSearch() {
  const [results, setResults] = useState<UnifiedSearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recordSearch = useRecordSearch();

  const search = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        // Search YouTube
        const youtubeResults = await searchYouTube(query);

        // Record search in backend
        recordSearch.mutate({
          searchQuery: query,
          platform: 'YouTube',
        });

        setResults(youtubeResults);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    },
    [recordSearch]
  );

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return {
    results,
    isLoading,
    error,
    search,
    clearResults,
  };
}
