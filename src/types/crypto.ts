export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';
export type Crypto = { id: CryptoId; nombre: string; simbolo: string; usd: number };
export type QueryState = 'initial' | 'loading' | 'result' | 'empty' | 'error';
