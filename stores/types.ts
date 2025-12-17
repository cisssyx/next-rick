import { Character } from '@/types/characters';

export type ViewMode = 'grid' | 'list';

export interface CharacterStoreState {
  selectedCharacters: Character[];
  favoriteIds: number[];
  viewMode: ViewMode;
  _hasHydrated: boolean;
}

export interface CharacterStoreActions {
  toggleCharacterSelection: (character: Character) => void;
  toggleFavorite: (character: Character) => void;
  setViewMode: (mode: ViewMode) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export type CharacterStore = CharacterStoreState & CharacterStoreActions;
