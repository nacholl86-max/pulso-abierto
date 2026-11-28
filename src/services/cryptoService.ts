import { COINS } from '../data/coins';
import type { Crypto } from '../types/crypto';
const API_URL = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
type ApiPrice = { usd: number };
function isPrice(value: unknown): value is ApiPrice {
  return typeof value === 'object' && value !== null && 'usd' in value &&
    typeof value.usd === 'number' && Number.isFinite(value.usd) && value.usd >= 0;
}
export async function getCryptos(signal?: AbortSignal): Promise<Crypto[]> {
  const response = await fetch(API_URL, { headers: { Accept: 'application/json' }, signal });
  if (!response.ok) throw new Error(`CoinGecko devolvió HTTP ${response.status}`);
  const json: unknown = await response.json();
  if (typeof json !== 'object' || json === null || Array.isArray(json)) throw new Error('Respuesta JSON no válida');
  const prices = json as Record<string, unknown>;
  return COINS.flatMap(coin => {
    const item = prices[coin.id];
    if (item === undefined) return [];
    if (!isPrice(item)) throw new Error(`Precio no válido de ${coin.nombre}`);
    return [{ ...coin, usd: item.usd }];
  });
}
