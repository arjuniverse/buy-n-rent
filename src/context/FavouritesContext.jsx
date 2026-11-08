import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [ids, setIds] = useLocalStorage('bnr_favourites', []);

  const toggle = useCallback(
    (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds]
  );
  const isFavourite = useCallback((id) => ids.includes(id), [ids]);

  const value = useMemo(() => ({ ids, toggle, isFavourite }), [ids, toggle, isFavourite]);
  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

export const useFavourites = () => {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used inside FavouritesProvider');
  return ctx;
};
