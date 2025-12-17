import { Character } from '@/types/characters';

export interface CharacterStoreState {
  selectedCharacters: Character[];
  favoriteIds: number[];
  _hasHydrated: boolean;
}

export interface CharacterStoreActions {
  toggleCharacterSelection: (character: Character) => void;
  toggleFavorite: (character: Character) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
}

export type CharacterStore = CharacterStoreState & CharacterStoreActions;
