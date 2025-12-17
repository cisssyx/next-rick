'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Character } from '@/types/characters';
import { cn } from '@/lib/utils';
import { useCharacterStore } from '@/stores';

interface CharacterListItemProps {
  character: Character;
}

const STATUS_COLORS = {
  Alive: 'bg-emerald-600 text-white border-emerald-700 shadow-sm',
  Dead: 'bg-red-600 text-white border-red-700 shadow-sm',
  unknown: 'bg-zinc-600 text-white border-zinc-700 shadow-sm',
} as const;

const GENDER_ICONS = {
  Male: '♂',
  Female: '♀',
  Genderless: '⚪',
  unknown: '?',
} as const;

export function CharacterListItem({ character }: CharacterListItemProps) {
  const {
    selectedCharacters,
    favoriteIds,
    toggleCharacterSelection,
    toggleFavorite,
  } = useCharacterStore();

  const isSelected = selectedCharacters.some((c) => c.id === character.id);
  const isFavorite = favoriteIds.includes(character.id);

  return (
    <div
      onClick={() => toggleCharacterSelection(character)}
      className={cn(
        'group flex cursor-pointer items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10',
        isSelected && 'border-emerald-500 ring-2 ring-emerald-500'
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          'size-8 shrink-0 rounded-full hover:bg-zinc-800',
          isFavorite
            ? 'text-red-500 hover:text-red-400'
            : 'text-zinc-500 hover:text-zinc-300'
        )}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(character);
        }}
      >
        <Heart className={cn('size-4', isFavorite && 'fill-current')} />
      </Button>

      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="64px"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-lg font-bold text-zinc-100 transition-colors group-hover:text-emerald-400">
            {character.name}
          </h3>
          <Badge
            className={cn(
              'shrink-0 border font-semibold',
              STATUS_COLORS[character.status]
            )}
          >
            <span className="mr-1 inline-block size-2 rounded-full bg-current" />
            {character.status}
          </Badge>
        </div>
        <p className="text-sm text-zinc-400">
          {character.species} · {GENDER_ICONS[character.gender]}{' '}
          {character.gender}
        </p>
      </div>

      <div className="hidden min-w-0 flex-1 flex-col gap-1 md:flex">
        <p className="text-xs text-zinc-500">Last known location</p>
        <p className="truncate text-sm text-zinc-300">
          {character.location.name}
        </p>
      </div>

      <div className="hidden min-w-0 flex-1 flex-col gap-1 lg:flex">
        <p className="text-xs text-zinc-500">Origin</p>
        <p className="truncate text-sm text-zinc-300">
          {character.origin.name}
        </p>
      </div>

      <div className="shrink-0 text-sm text-zinc-600">#{character.id}</div>
    </div>
  );
}
