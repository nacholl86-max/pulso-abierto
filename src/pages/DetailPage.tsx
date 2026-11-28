import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COINS, formatUSD, isCryptoId } from '../data/coins';
import StatusMessage from '../components/StatusMessage';
import FavoriteButton from '../components/FavoriteButton';
import { getCryptos } from '../services/cryptoService';
import type { Crypto, QueryState } from '../types/crypto';
export default function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const [state, setState] = useState<QueryState>('loading');
  const [coin, setCoin] = useState<Crypto | null>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!isCryptoId(id)) { setState('empty'); setCoin(null); return; }
    const controller = new AbortController();
    setState('loading'); setCoin(null);
    void getCryptos(controller.signal).then(items => {
      if (controller.signal.aborted) return;
      const found = items.find(item => item.id === id) ?? null;
      setCoin(found); setState(found ? 'result' : 'empty');
    }).catch(error => {
      if (controller.signal.aborted) return;
      console.error('No se pudo recuperar el detalle:', error); setState('error');
    });
    return () => controller.abort();
  }, [id, attempt]);
  const known = COINS.find(item => item.id === id);
  return <main id="contenido" className="container detail-main"><section className="panel"><Link to="/">← Volver a cotizaciones</Link>
    <h2>{known ? `Detalle de ${known.nombre}` : 'Criptomoneda inexistente'}</h2>
    {!known ? <p role="status">No existe una criptomoneda con ese identificador. Las opciones disponibles son Bitcoin, Ethereum y Solana.</p> : <>
      <StatusMessage state={state} onRetry={() => setAttempt(prev => prev + 1)}/>
      {coin && state === 'result' && <article className="detail-data"><h3>{coin.nombre} ({coin.simbolo})</h3>
        <p className="value">{formatUSD(coin.usd)}</p><FavoriteButton id={coin.id} name={coin.nombre}/><p>Precio expresado en dólares estadounidenses (USD).</p>
        <p>Fuente: CoinGecko · Precio consultado al abrir esta página.</p></article>}
    </>}
  </section></main>;
}
