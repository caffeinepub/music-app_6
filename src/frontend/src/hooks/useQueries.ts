import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { SearchRecord, UserPreferences } from '../backend';

export function useSearchHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<SearchRecord[]>({
    queryKey: ['searchHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSearchHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserPreferences() {
  const { actor, isFetching } = useActor();

  return useQuery<UserPreferences | null>({
    queryKey: ['userPreferences'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserPreferences();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordSearch() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      searchQuery,
      platform,
    }: {
      searchQuery: string;
      platform: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      const timestamp = BigInt(Date.now() * 1_000_000); // Convert to nanoseconds
      await actor.recordSearch(searchQuery, platform, timestamp);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['searchHistory'] });
    },
  });
}

export function useUpdatePreferences() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (preferredPlatforms: string[]) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updatePreferences(preferredPlatforms);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userPreferences'] });
    },
  });
}
