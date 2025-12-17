'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Character } from '@/types/characters';
import { cn } from '@/lib/utils';
import { useCharacterStore } from '@/stores';

interface CharacterCardProps {
  character: Character;
}

const STATUS_COLORS = {
  Alive:
    'bg-emerald-600 text-white border-emerald-700 shadow-lg shadow-emerald-900/50',
  Dead: 'bg-red-600 text-white border-red-700 shadow-lg shadow-red-900/50',
  unknown:
    'bg-zinc-600 text-white border-zinc-700 shadow-lg shadow-zinc-900/50',
} as const;

const GENDER_ICONS = {
  Male: '♂',
  Female: '♀',
  Genderless: '⚪',
  unknown: '?',
} as const;

export function CharacterCard({ character }: CharacterCardProps) {
  const {
    selectedCharacters,
    favoriteIds,
    toggleCharacterSelection,
    toggleFavorite,
  } = useCharacterStore();

  const isSelected = selectedCharacters.some((c) => c.id === character.id);
  const isFavorite = favoriteIds.includes(character.id);

  return (
    <Card
      onClick={() => toggleCharacterSelection(character)}
      className={cn(
        'group relative cursor-pointer overflow-hidden border-zinc-800 bg-zinc-900/50 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10',
        isSelected && 'border-emerald-500 ring-2 ring-emerald-500'
      )}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        <Button
          variant="ghost"
          size="icon"
          className={cn(
            'absolute left-2 top-2 size-8 rounded-full bg-black/50 backdrop-blur-sm hover:bg-black/70',
            isFavorite
              ? 'text-red-500 hover:text-red-400'
              : 'text-white/70 hover:text-white'
          )}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(character);
          }}
        >
          <Heart className={cn('size-4', isFavorite && 'fill-current')} />
        </Button>

        <Badge
          className={cn(
            'absolute right-2 top-2 border font-semibold',
            STATUS_COLORS[character.status]
          )}
        >
          <span className="mr-1 inline-block size-2 rounded-full bg-current" />
          {character.status}
        </Badge>
      </div>

      <CardContent className="space-y-3 p-4">
        <div>
          <h3 className="truncate text-lg font-bold text-zinc-100 transition-colors group-hover:text-emerald-400">
            {character.name}
          </h3>
          <p className="text-sm text-zinc-500">{character.species}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-zinc-400">
            <span className="text-lg">{GENDER_ICONS[character.gender]}</span>
            <span>{character.gender}</span>
          </div>
          <div className="text-xs text-zinc-600">#{character.id}</div>
        </div>

        <div className="space-y-1 border-t border-zinc-800 pt-3">
          <p className="text-xs text-zinc-500">Last known location:</p>
          <p className="truncate text-sm text-zinc-300">
            {character.location.name}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
