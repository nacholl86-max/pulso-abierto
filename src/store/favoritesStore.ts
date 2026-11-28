import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CryptoId } from '../types/crypto';

type FavoritesStore = {
  favorites: CryptoId[];
  toggleFavorite: (id: CryptoId) => void;
};

// Unica fuente de verdad: solo identificadores, no datos de cotizacion.
export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) => set((state) => ({
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((favorite) => favorite !== id)
          : [...state.favorites, id],
      })),
    }),
    { name: 'pulso-abierto-favorites', storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites }) },
  ),
);
