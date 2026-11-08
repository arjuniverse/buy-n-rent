import { createContext, useCallback, useContext, useMemo } from 'react';
import seedListings from '../data/listings.json';
import { CATEGORY_BY_ID } from '../data/categories';
import useLocalStorage from '../hooks/useLocalStorage';

const ListingsContext = createContext(null);

export function ListingsProvider({ children }) {
  // Listings created through the "Add listing" form persist locally.
  const [userListings, setUserListings] = useLocalStorage('bnr_user_listings', []);

  const listings = useMemo(() => [...userListings, ...seedListings], [userListings]);

  const addListing = useCallback(
    (data, owner) => {
      const cat = CATEGORY_BY_ID[data.category];
      const listing = {
        id: `user-${Date.now()}`,
        ...data,
        categoryGroup: cat.group,
        status: 'available',
        createdAt: new Date().toISOString(),
        featured: false,
        popular: false,
        isUserListing: true,
        seller: {
          name: owner.name,
          type: 'Individual',
          rating: 5,
          reviews: 0,
          memberSince: owner.joined || String(new Date().getFullYear()),
          verified: false,
          responseTime: 'New seller',
        },
      };
      setUserListings((prev) => [listing, ...prev]);
      return listing;
    },
    [setUserListings]
  );

  const removeListing = useCallback((id) => setUserListings((prev) => prev.filter((l) => l.id !== id)), [setUserListings]);
  const getById = useCallback((id) => listings.find((l) => l.id === id), [listings]);

  const value = useMemo(
    () => ({ listings, userListings, addListing, removeListing, getById }),
    [listings, userListings, addListing, removeListing, getById]
  );
  return <ListingsContext.Provider value={value}>{children}</ListingsContext.Provider>;
}

export const useListings = () => {
  const ctx = useContext(ListingsContext);
  if (!ctx) throw new Error('useListings must be used inside ListingsProvider');
  return ctx;
};
