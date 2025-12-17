'use client';

import { CharacterCard } from './CharacterCard';
import { CharacterListItem } from './CharacterListItem';
import {
  CharacterGridSkeleton,
  CharacterListSkeleton,
} from './CharacterSkeleton';
import { useCharacterStore } from '@/stores';
import type { Character } from '@/types/characters';

interface CharacterGridProps {
  characters: Character[];
  isLoading?: boolean;
}

export function CharacterGrid({ characters, isLoading }: CharacterGridProps) {
  const viewMode = useCharacterStore((state) => state.viewMode);

  if (isLoading) {
    return viewMode === 'grid' ? (
      <CharacterGridSkeleton />
    ) : (
      <CharacterListSkeleton />
    );
  }

  if (characters.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16">
        <div className="mb-4 text-6xl">🛸</div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">
          No Characters Found
        </h3>
        <p className="text-muted-foreground">
          Try adjusting your filters or search for a different dimension.
        </p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-3">
        {characters.map((character) => (
          <CharacterListItem key={character.id} character={character} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
