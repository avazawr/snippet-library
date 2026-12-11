import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";

interface FavoritesState {
  snippetsIds: string[];
  addToFavorites: (id: string) => void;
  removeFromFavorites: (id: string) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  immer(
    persist(
      (set) => ({
        snippetsIds: [],

        addToFavorites: (id) =>
          set((state) => {
            if (!state.snippetsIds.includes(id)) {
              state.snippetsIds.push(id);
            }
          }),

        removeFromFavorites: (id) =>
          set((state) => {
            state.snippetsIds = state.snippetsIds.filter(
              (snippetsId: string) => snippetsId !== id,
            );
          }),
        clearFavorites: () =>
          set((state) => {
            state.snippetsIds = [];
          }),
      }),
      { name: "snippets-favorite" },
    ),
  ),
);
