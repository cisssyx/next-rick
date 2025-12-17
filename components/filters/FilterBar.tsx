'use client';

import { X, LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusFilter } from './StatusFilter';
import { GenderFilter } from './GenderFilter';
import { useCharacterStore } from '@/stores/character-store';
import type { CharacterStatus, CharacterGender } from '@/types/rick-and-morty';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  status: string;
  gender: string;
  onStatusChange: (value: CharacterStatus | '') => void;
  onGenderChange: (value: CharacterGender | '') => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export function FilterBar({
  status,
  gender,
  onStatusChange,
  onGenderChange,
  onClearFilters,
  hasActiveFilters,
}: FilterBarProps) {
  const { viewMode, setViewMode } = useCharacterStore();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 backdrop-blur-sm">
      {/* Filters Section */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-zinc-400">Status:</label>
          <StatusFilter value={status} onChange={onStatusChange} />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-zinc-400">Gender:</label>
          <GenderFilter value={gender} onChange={onGenderChange} />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="border-zinc-700 bg-zinc-800 text-zinc-300 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-400"
          >
            <X className="mr-1 size-4" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800/50 p-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setViewMode('grid')}
          className={cn(
            'h-8 w-8 p-0',
            viewMode === 'grid'
              ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300'
              : 'text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300'
          )}
          title="Grid View"
        >
          <LayoutGrid className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setViewMode('list')}
          className={cn(
            'h-8 w-8 p-0',
            viewMode === 'list'
              ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 hover:text-emerald-300'
              : 'text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300'
          )}
          title="List View"
        >
          <List className="size-4" />
        </Button>
      </div>
    </div>
  );
}
