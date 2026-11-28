import CoinCard from './CoinCard';
import type { Crypto } from '../types/crypto';
export default function CoinList({ cryptos }: { cryptos: Crypto[] }) {
  return <div className="card-grid">{cryptos.map(crypto => <CoinCard key={crypto.id} crypto={crypto}/>)}</div>;
}
