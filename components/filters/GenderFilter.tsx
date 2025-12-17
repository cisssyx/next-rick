'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CharacterGender } from '@/types/rick-and-morty';

interface GenderFilterProps {
  value: string;
  onChange: (value: CharacterGender | '') => void;
}

const GENDER_OPTIONS: { value: CharacterGender | 'all'; label: string }[] = [
  { value: 'all', label: 'All Genders' },
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Genderless', label: 'Genderless' },
  { value: 'unknown', label: 'Unknown' },
];

export function GenderFilter({ value, onChange }: GenderFilterProps) {
  const handleChange = (newValue: string) => {
    onChange(newValue === 'all' ? '' : (newValue as CharacterGender));
  };

  return (
    <Select value={value || 'all'} onValueChange={handleChange}>
      <SelectTrigger className="w-[180px] border-border bg-background text-foreground">
        <SelectValue placeholder="Select gender" />
      </SelectTrigger>
      <SelectContent className="border-border bg-popover">
        {GENDER_OPTIONS.map((option) => (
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
