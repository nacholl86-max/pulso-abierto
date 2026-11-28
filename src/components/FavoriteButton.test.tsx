import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FavoriteButton from './FavoriteButton';
import { useFavoritesStore } from '../store/favoritesStore';

describe('Favoritos', () => {
  beforeEach(() => useFavoritesStore.setState({ favorites: [] }));
  it('marca y desmarca una moneda y cambia el estado visible', async () => {
    const user = userEvent.setup();
    render(<FavoriteButton id="bitcoin" name="Bitcoin"/>);
    const button = screen.getByRole('button', { name: /marcar bitcoin como favorito/i });
    await user.click(button);
    expect(screen.getByRole('button', { name: /quitar bitcoin de favorito/i })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: /quitar bitcoin de favorito/i }));
    expect(screen.getByRole('button', { name: /marcar bitcoin como favorito/i })).toHaveAttribute('aria-pressed', 'false');
  });
  it('comparte la seleccion entre dos vistas consumidoras', async () => {
    const user = userEvent.setup();
    render(<><section aria-label="listado"><FavoriteButton id="solana" name="Solana"/></section><section aria-label="detalle"><FavoriteButton id="solana" name="Solana"/></section></>);
    await user.click(screen.getAllByRole('button', { name: /marcar solana como favorito/i })[0]);
    expect(screen.getAllByRole('button', { name: /quitar solana de favorito/i })).toHaveLength(2);
  });
});
