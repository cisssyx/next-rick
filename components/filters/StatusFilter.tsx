'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CharacterStatus } from '@/types/rick-and-morty';

interface StatusFilterProps {
  value: string;
  onChange: (value: CharacterStatus | '') => void;
}

const STATUS_OPTIONS: { value: CharacterStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'Alive', label: 'Alive' },
  { value: 'Dead', label: 'Dead' },
  { value: 'unknown', label: 'Unknown' },
];

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const handleChange = (newValue: string) => {
    onChange(newValue === 'all' ? '' : (newValue as CharacterStatus));
  };

  return (
    <Select value={value || 'all'} onValueChange={handleChange}>
      <SelectTrigger className="w-[180px] border-border bg-background text-foreground">
        <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent className="border-border bg-popover">
        {STATUS_OPTIONS.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="text-foreground focus:bg-accent focus:text-accent-foreground"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
