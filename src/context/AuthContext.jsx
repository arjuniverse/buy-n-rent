import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const AuthContext = createContext(null);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Simulated authentication: no server, the "session" is a localStorage record. */
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('bnr_user', null);

  const login = useCallback(
    async ({ email }) => {
      await wait(700);
      const name = email
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      setUser((prev) => (prev && prev.email === email ? prev : { name, email, phone: '', city: 'Bengaluru', joined: '2026' }));
    },
    [setUser]
  );

  const signup = useCallback(
    async ({ name, email, phone }) => {
      await wait(900);
      setUser({ name: name.trim(), email: email.trim(), phone: phone.trim(), city: 'Bengaluru', joined: String(new Date().getFullYear()) });
    },
    [setUser]
  );

  const logout = useCallback(() => setUser(null), [setUser]);
  const updateProfile = useCallback((patch) => setUser((u) => ({ ...u, ...patch })), [setUser]);

  const value = useMemo(() => ({ user, login, signup, logout, updateProfile }), [user, login, signup, logout, updateProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
