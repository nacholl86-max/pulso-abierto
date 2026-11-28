import { Link } from 'react-router-dom';
import { formatUSD } from '../data/coins';
import FavoriteButton from './FavoriteButton';
import type { Crypto } from '../types/crypto';
export default function CoinCard({ crypto }: { crypto: Crypto }) {
  return <article className="coin-card"><h3>{crypto.nombre}</h3><span className="symbol">{crypto.simbolo}</span>
    <p className="value">{formatUSD(crypto.usd)}</p><span className="currency">Dólares estadounidenses (USD)</span>
    <div className="card-actions"><Link to={`/criptomonedas/${crypto.id}`}>Ver detalle de {crypto.nombre}</Link>
      <FavoriteButton id={crypto.id} name={crypto.nombre}/></div>
  </article>;
}
