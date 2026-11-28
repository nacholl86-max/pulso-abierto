import { useFavoritesStore } from '../store/favoritesStore';
import type { CryptoId } from '../types/crypto';

type Props = { id: CryptoId; name: string };
export default function FavoriteButton({ id, name }: Props) {
  const favorite = useFavoritesStore((state) => state.favorites.includes(id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);
  return <button type="button" className="secondary" aria-pressed={favorite}
    aria-label={`${favorite ? 'Quitar' : 'Marcar'} ${name} ${favorite ? 'de' : 'como'} favorito`}
    onClick={() => toggleFavorite(id)}>
    {favorite ? '★ Quitar favorito' : '☆ Marcar favorito'}
  </button>;
}
