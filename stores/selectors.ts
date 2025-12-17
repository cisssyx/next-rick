import { useCharacterStore } from './useCharacterStore';

export const useHasHydrated = () =>
  useCharacterStore((state) => state._hasHydrated);

export const useViewMode = () => useCharacterStore((state) => state.viewMode);

export const useSelectedCharacters = () =>
  useCharacterStore((state) => state.selectedCharacters);

export const useFavoriteIds = () =>
  useCharacterStore((state) => state.favoriteIds);

export const useIsCharacterSelected = (characterId: number) =>
  useSelectedCharacters().some((character) => character.id === characterId);

export const useIsCharacterFavorite = (characterId: number) =>
  useFavoriteIds().includes(characterId);
