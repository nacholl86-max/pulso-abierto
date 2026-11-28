import { useState } from 'react';
import type { FormEvent } from 'react';
import { z } from 'zod';
import type { CryptoId } from '../types/crypto';
export type CoinFilter = CryptoId | 'todas';
export type Query = { search: string; coin: CoinFilter };
const schema = z.object({
  search: z.string().trim().min(2, 'Escribí al menos 2 caracteres (o «Todas»).'),
  coin: z.enum(['todas', 'bitcoin', 'ethereum', 'solana'], { error: 'Elegí una moneda válida.' })
});
type Errors = Partial<Record<keyof Query, string>>;
type Props = { loading: boolean; onQuery: (query: Query) => void };
export default function QueryForm({ loading, onQuery }: Props) {
  const [search, setSearch] = useState('Todas');
  const [coin, setCoin] = useState<CoinFilter>('todas');
  const [errors, setErrors] = useState<Errors>({});
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = schema.safeParse({ search, coin });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === 'search' || field === 'coin') && !next[field]) next[field] = issue.message;
      }
      setErrors(next); return;
    }
    setErrors({}); onQuery(result.data as Query);
  }
  return <form onSubmit={submit} noValidate>
    <div className="form-field"><label htmlFor="search">Buscar por nombre o símbolo</label>
      <input id="search" name="search" value={search} onChange={event => { setSearch(event.target.value); setErrors(prev => ({ ...prev, search: undefined })); }} aria-invalid={Boolean(errors.search)} aria-describedby={errors.search ? 'search-error' : 'search-help'} disabled={loading}/>
      <small id="search-help">Escribí «Todas» para mostrar las tres criptomonedas.</small>
      {errors.search && <p className="field-error" id="search-error" role="alert">{errors.search}</p>}</div>
    <div className="form-field"><label htmlFor="coin">Filtrar por criptomoneda</label>
      <select id="coin" name="coin" value={coin} onChange={event => { setCoin(event.target.value as CoinFilter); setErrors(prev => ({ ...prev, coin: undefined })); }} aria-invalid={Boolean(errors.coin)} aria-describedby={errors.coin ? 'coin-error' : undefined} disabled={loading}>
        <option value="todas">Todas</option><option value="bitcoin">Bitcoin</option><option value="ethereum">Ethereum</option><option value="solana">Solana</option>
      </select>{errors.coin && <p className="field-error" id="coin-error" role="alert">{errors.coin}</p>}</div>
    <button type="submit" disabled={loading}>{loading ? 'Consultando…' : 'Consultar precios actuales'}</button>
  </form>;
}
