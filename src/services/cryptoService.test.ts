import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCryptos } from './cryptoService';

afterEach(() => vi.unstubAllGlobals());
describe('Servicio CoinGecko', () => {
  it('interpreta y transforma un JSON correcto en monedas tipadas', async () => {
    const fakeFetch = vi.fn().mockResolvedValue({ok: true, json: async () => ({bitcoin:{usd:70000}, ethereum:{usd:3400}, solana:{usd:180}})});
    vi.stubGlobal('fetch', fakeFetch);
    const result = await getCryptos();
    expect(result).toEqual([
      {id:'bitcoin',nombre:'Bitcoin',simbolo:'BTC',usd:70000},
      {id:'ethereum',nombre:'Ethereum',simbolo:'ETH',usd:3400},
      {id:'solana',nombre:'Solana',simbolo:'SOL',usd:180},
    ]);
    expect(fakeFetch).toHaveBeenCalledTimes(1);
  });
  it('rechaza una respuesta HTTP fallida', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ok:false,status:503}));
    await expect(getCryptos()).rejects.toThrow(/HTTP 503/);
  });
});
