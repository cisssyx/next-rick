'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Character } from '@/types/rick-and-morty';
import { cn } from '@/lib/utils';

interface CharacterCardProps {
  character: Character;
}

const STATUS_COLORS = {
  Alive: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  Dead: 'bg-red-500/20 text-red-400 border-red-500/30',
  unknown: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/30',
} as const;

const GENDER_ICONS = {
  Male: '♂',
  Female: '♀',
  Genderless: '⚪',
  unknown: '?',
} as const;

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Card className="group overflow-hidden border-zinc-800 bg-zinc-900/50 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60" />
        <Badge
          className={cn(
            'absolute right-2 top-2 border',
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
