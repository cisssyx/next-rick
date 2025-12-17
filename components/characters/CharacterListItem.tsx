'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import type { Character } from '@/types/rick-and-morty';
import { cn } from '@/lib/utils';

interface CharacterListItemProps {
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

export function CharacterListItem({ character }: CharacterListItemProps) {
  return (
    <div className="group flex items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-all duration-300 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10">
      {/* Avatar */}
      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="64px"
        />
      </div>

      {/* Main Info */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate text-lg font-bold text-zinc-100 transition-colors group-hover:text-emerald-400">
            {character.name}
          </h3>
          <Badge
            className={cn('shrink-0 border', STATUS_COLORS[character.status])}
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

      {/* Location */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 md:flex">
        <p className="text-xs text-zinc-500">Last known location</p>
        <p className="truncate text-sm text-zinc-300">
          {character.location.name}
        </p>
      </div>

      {/* Origin */}
      <div className="hidden min-w-0 flex-1 flex-col gap-1 lg:flex">
        <p className="text-xs text-zinc-500">Origin</p>
        <p className="truncate text-sm text-zinc-300">
          {character.origin.name}
        </p>
      </div>

      {/* ID */}
      <div className="shrink-0 text-sm text-zinc-600">#{character.id}</div>
    </div>
  );
}
