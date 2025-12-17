'use client';

import { useMemo } from 'react';
import { useQueryState, parseAsString, parseAsInteger } from 'nuqs';
import { useCharacters } from '@/hooks/queries/use-characters';
import { CharacterApiResponse, CharacterFilters } from '@/types/api-types';
import { CharacterGender, CharacterStatus } from '@/types/characters';
import { CharacterGrid } from './CharacterGrid';
import { FilterBar } from '@/components/filters';
import { Pagination } from '@/components/Pagination';

interface CharactersContentProps {
  initialData: CharacterApiResponse;
  initialFilters: CharacterFilters;
}

export function CharactersContent({
  initialData,
  initialFilters,
}: CharactersContentProps) {
  const [status, setStatus] = useQueryState(
    'status',
    parseAsString.withDefault('').withOptions({ shallow: false })
  );

  const [gender, setGender] = useQueryState(
    'gender',
    parseAsString.withDefault('').withOptions({ shallow: false })
  );

  const [page, setPage] = useQueryState(
    'page',
    parseAsInteger.withDefault(1).withOptions({ shallow: false })
  );

  const currentFilters: CharacterFilters = {
    status: (status as CharacterStatus) || undefined,
    gender: (gender as CharacterGender) || undefined,
    page: page || 1,
  };

  const filtersMatch = useMemo(() => {
    return (
      currentFilters.status === initialFilters.status &&
      currentFilters.gender === initialFilters.gender &&
      currentFilters.page === initialFilters.page
    );
  }, [currentFilters, initialFilters]);

  const { data, isFetching } = useCharacters({
    filters: currentFilters,
    initialData: filtersMatch ? initialData : undefined,
  });

  const characters = data ?? (filtersMatch ? initialData : undefined);
  const isLoading = isFetching || !characters;

  const handleStatusChange = (value: CharacterStatus | '') => {
    setStatus(value || null);
    setPage(1);
  };

  const handleGenderChange = (value: CharacterGender | '') => {
    setGender(value || null);
    setPage(1);
  };

  const handleClearFilters = () => {
    setStatus(null);
    setGender(null);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters = Boolean(status || gender);

  return (
    <div className="space-y-6">
      <FilterBar
        status={status}
        gender={gender}
        onStatusChange={handleStatusChange}
        onGenderChange={handleGenderChange}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <CharacterGrid
        characters={characters?.results ?? []}
        isLoading={isLoading}
      />

      {characters && characters.info.pages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={characters.info.pages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
