import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { useFavoritesStore } from '../store/favoritesStore';
import * as service from '../services/cryptoService';

vi.mock('../services/cryptoService', () => ({ getCryptos: vi.fn() }));
const getCryptos = vi.mocked(service.getCryptos);
beforeEach(() => { getCryptos.mockReset(); useFavoritesStore.setState({ favorites: [] }); });
function mount() { render(<MemoryRouter><HomePage/></MemoryRouter>); }

describe('Consulta de cotizaciones', () => {
  it('muestra carga y luego resultados', async () => {
    let complete!: (value: Awaited<ReturnType<typeof service.getCryptos>>) => void;
    getCryptos.mockImplementation(() => new Promise(resolve => { complete = resolve; }));
    const user = userEvent.setup(); mount();
    await user.click(screen.getByRole('button', {name:'Consultar precios actuales'}));
    expect(screen.getByRole('status')).toHaveTextContent(/cargando/i);
    complete([{id:'bitcoin',nombre:'Bitcoin',simbolo:'BTC',usd:70000}]);
    expect(await screen.findByRole('heading', {name:'Bitcoin'})).toBeInTheDocument();
    expect(screen.getByText(/Mostrando 1 de 1/)).toBeInTheDocument();
  });
  it('muestra error y permite volver a intentar', async () => {
    const user = userEvent.setup();
    getCryptos.mockRejectedValueOnce(new Error('red caída'))
      .mockResolvedValueOnce([{id:'solana',nombre:'Solana',simbolo:'SOL',usd:100}]);
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mount();
    await user.click(screen.getByRole('button', {name:'Consultar precios actuales'}));
    const retry = await screen.findByRole('button',{name:'Volver a intentar'});
    expect(within(retry.parentElement!).getByRole('status')).toHaveTextContent(/no se pudieron obtener/i);
    await user.click(retry);
    expect(await screen.findByRole('heading',{name:'Solana'})).toBeInTheDocument();
    errorSpy.mockRestore();
  });
});
