'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchCharacters } from '@/services/api/character-api';
import { queryKeys } from './query-keys';
import { CharacterFilters, CharacterApiResponse } from '@/types/api-types';

interface UseCharactersOptions {
  filters?: CharacterFilters;
  initialData?: CharacterApiResponse;
}

export function useCharacters({
  filters,
  initialData,
}: UseCharactersOptions = {}) {
  return useQuery({
    queryKey: queryKeys.characters.list(filters),
    queryFn: () => fetchCharacters(filters),
    initialData,
    initialDataUpdatedAt: Date.now(),
    staleTime: 0,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
