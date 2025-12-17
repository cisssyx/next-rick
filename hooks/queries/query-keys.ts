import { CharacterFilters } from '@/types/api-types';

export const queryKeys = {
  characters: {
    all: ['characters'] as const,
    list: (filters?: CharacterFilters) =>
      [...queryKeys.characters.all, 'list', filters] as const,
  },
} as const;
