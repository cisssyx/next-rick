'use client';

import { X, LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusFilter } from './StatusFilter';
import { GenderFilter } from './GenderFilter';

import { cn } from '@/lib/utils';
import { CharacterGender, CharacterStatus } from '@/types/characters';
import { useCharacterStore } from '@/stores';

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
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
      {/* Filters Section */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-muted-foreground">
            Status:
          </label>
          <StatusFilter value={status} onChange={onStatusChange} />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-muted-foreground">
            Gender:
          </label>
          <GenderFilter value={gender} onChange={onGenderChange} />
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
            className="border-border bg-secondary text-foreground hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="mr-1 size-4" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center gap-1 rounded-lg border border-border bg-secondary p-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setViewMode('grid')}
          className={cn(
            'size-8 p-0',
            viewMode === 'grid'
              ? 'bg-primary/20 text-primary hover:bg-primary/30 hover:text-primary'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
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
            'size-8 p-0',
            viewMode === 'list'
              ? 'bg-primary/20 text-primary hover:bg-primary/30 hover:text-primary'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          )}
          title="List View"
        >
          <List className="size-4" />
        </Button>
      </div>
    </div>
  );
}
