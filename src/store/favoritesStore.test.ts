import { beforeEach, describe, expect, it } from 'vitest';
import { useFavoritesStore } from './favoritesStore';
beforeEach(() => { localStorage.clear(); useFavoritesStore.setState({ favorites: [] }); });
describe('Persistencia selectiva', () => {
  it('guarda altas y bajas sin persistir datos temporales', () => {
    useFavoritesStore.getState().toggleFavorite('ethereum');
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favorites')!).state).toEqual({favorites:['ethereum']});
    useFavoritesStore.getState().toggleFavorite('ethereum');
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favorites')!).state).toEqual({favorites:[]});
  });
});
