import { useRef, useState } from 'react';
import QueryForm from '../components/QueryForm';
import type { Query } from '../components/QueryForm';
import StatusMessage from '../components/StatusMessage';
import CoinList from '../components/CoinList';
import { useFavoritesStore } from '../store/favoritesStore';
import { getCryptos } from '../services/cryptoService';
import { COINS } from '../data/coins';
import type { Crypto, QueryState } from '../types/crypto';
const DEMO_PRICES: Record<Crypto['id'], number> = { bitcoin: 68000, ethereum: 3500, solana: 150 };
const DEMO_COINS: Crypto[] = COINS.map(coin => ({ ...coin, usd: DEMO_PRICES[coin.id] }));
export default function HomePage() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [status, setStatus] = useState<QueryState>('initial');
  const [query, setQuery] = useState<Query>({ search: 'Todas', coin: 'todas' });
  const favoriteCount = useFavoritesStore((state) => state.favorites.length);
  const [demo, setDemo] = useState(false);
  const requestId = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const visible = cryptos.filter(crypto => {
    const search = query.search.trim().toLowerCase();
    const matchesText = search === 'todas' || crypto.nombre.toLowerCase().includes(search) || crypto.simbolo.toLowerCase().includes(search);
    return matchesText && (query.coin === 'todas' || crypto.id === query.coin);
  });
  async function consult(next: Query = query) {
    if (status === 'loading') return;
    const current = ++requestId.current;
    controller.current?.abort();
    const abort = new AbortController(); controller.current = abort;
    setQuery(next); setDemo(false); setStatus('loading'); setCryptos([]);
    try {
      const result = await getCryptos(abort.signal);
      if (current !== requestId.current) return;
      setCryptos(result); setStatus(result.length === 0 ? 'empty' : 'result');
    } catch (error: unknown) {
      if (current !== requestId.current || abort.signal.aborted) return;
      console.error('Fallo al consultar CoinGecko:', error);
      setStatus('error');
    }
  }
  function simulate(state: QueryState) {
    ++requestId.current; controller.current?.abort(); controller.current = null;
    setDemo(true); setStatus(state);
    setCryptos(state === 'result' ? DEMO_COINS : []);
    setQuery({ search: 'Todas', coin: 'todas' });
  }
  const effectiveStatus = status === 'result' && visible.length === 0 ? 'empty' : status;
  return <main id="contenido" className="container page-grid">
    <section className="panel" aria-labelledby="consulta-title"><h2 id="consulta-title">Consulta de cotizaciones</h2>
      <p>Los valores se obtienen de CoinGecko al momento de la consulta.</p>
      <QueryForm loading={status === 'loading'} onQuery={next => { void consult(next); }}/>
      <div className="demo-controls"><h3>Pruebas de estados</h3><p>Solo para probar la interfaz; las cotizaciones simuladas son ficticias.</p>
        <div className="demo-buttons"><button type="button" className="secondary" onClick={() => simulate('loading')}>Simular carga</button>
          <button type="button" className="secondary" onClick={() => simulate('result')}>Simular resultados</button>
          <button type="button" className="secondary" onClick={() => simulate('empty')}>Simular sin resultados</button>
          <button type="button" className="secondary" onClick={() => simulate('error')}>Simular error</button></div>
      </div></section>
    <section className="panel" aria-labelledby="results-title"><h2 id="results-title">Resultados</h2><p aria-live="polite">Favoritos guardados: {favoriteCount}</p>
      <StatusMessage state={effectiveStatus} demo={demo} onRetry={() => { void consult(); }}/>
      {status === 'result' && visible.length > 0 && <><p className="result-count">Mostrando {visible.length} de {cryptos.length} criptomonedas.</p>
        <CoinList cryptos={visible}/></>}
    </section>
  </main>;
}
