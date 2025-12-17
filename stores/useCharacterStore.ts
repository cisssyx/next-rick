import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';
import { CharacterStore, CharacterStoreState } from './types';

const initialState: CharacterStoreState = {
  selectedCharacters: [],
  favoriteIds: [],
  viewMode: 'grid',
  _hasHydrated: false,
};

export const useCharacterStore = create<CharacterStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setHasHydrated: (hasHydrated) => set({ _hasHydrated: hasHydrated }),

        setViewMode: (mode) => set({ viewMode: mode }, false, 'setViewMode'),

        toggleCharacterSelection: (character) =>
          set(
            (state) => {
              const isSelected = state.selectedCharacters.some(
                (c) => c.id === character.id
              );
              return {
                selectedCharacters: isSelected
                  ? state.selectedCharacters.filter(
                      (c) => c.id !== character.id
                    )
                  : [...state.selectedCharacters, character],
              };
            },
            false,
            'toggleCharacterSelection'
          ),

        toggleFavorite: (character) =>
          set(
            (state) => ({
              favoriteIds: state.favoriteIds.includes(character.id)
                ? state.favoriteIds.filter((id) => id !== character.id)
                : [...state.favoriteIds, character.id],
            }),
            false,
            'toggleFavorite'
          ),
      }),
      {
        name: 'character-store',
        partialize: (state) => ({
          favoriteIds: state.favoriteIds,
          viewMode: state.viewMode,
        }),
        onRehydrateStorage: () => (state) => {
          state?.setHasHydrated(true);
        },
      }
    ),
    { name: 'CharacterStore' }
  )
);
