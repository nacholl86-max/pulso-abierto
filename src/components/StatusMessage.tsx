import type { QueryState } from '../types/crypto';
type Props = { state: QueryState; demo?: boolean; onRetry: () => void };
const MESSAGES: Record<QueryState, string> = {
  initial: 'Estado inicial: todavía no realizaste ninguna consulta.',
  loading: 'Cargando: consultando los precios, por favor aguardá…',
  result: 'Consulta exitosa: precios obtenidos de CoinGecko en USD.',
  empty: 'Sin resultados: la consulta terminó, pero no existen coincidencias.',
  error: 'Error: no se pudieron obtener los precios. Revisá la conexión o intentá nuevamente.'
};
export default function StatusMessage({ state, demo = false, onRetry }: Props) {
  return <div><p className="status" data-state={state} role="status" aria-live="polite">{demo ? `Demostración: ${MESSAGES[state]}` : MESSAGES[state]}</p>
    {state === 'error' && <button type="button" className="secondary" onClick={onRetry}>Volver a intentar</button>}
  </div>;
}
