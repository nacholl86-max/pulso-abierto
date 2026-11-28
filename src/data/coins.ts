import type { CryptoId } from '../types/crypto';
export const COINS: ReadonlyArray<{ id: CryptoId; nombre: string; simbolo: string }> = [
  { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC' },
  { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH' },
  { id: 'solana', nombre: 'Solana', simbolo: 'SOL' }
];
export const isCryptoId = (id: string | undefined): id is CryptoId => COINS.some(coin => coin.id === id);
export const formatUSD = (price: number): string => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 4 }).format(price);
