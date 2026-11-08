import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, MessageCircle, Plus, LayoutDashboard, LogOut, ChevronDown, User } from 'lucide-react';
import Logo from '../ui/Logo';
import { useAuth } from '../../context/AuthContext';
import { useFavourites } from '../../context/FavouritesContext';
import { initials } from '../../utils/format';

const LINKS = [
  { to: '/buy', label: 'Buy' },
  { to: '/rent', label: 'Rent' },
  { to: '/explore', label: 'Explore' },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-ink-100 text-ink-900' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { ids } = useFavourites();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e) => menuRef.current && !menuRef.current.contains(e.target) && setMenuOpen(false);
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/dashboard?tab=favourites"
            className="relative grid h-10 w-10 place-items-center rounded-xl text-ink-600 hover:bg-ink-100"
            aria-label={`Favourites (${ids.length})`}
          >
            <Heart size={20} />
            {ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                {ids.length}
              </span>
            )}
          </Link>
          <Link to="/messages" className="grid h-10 w-10 place-items-center rounded-xl text-ink-600 hover:bg-ink-100" aria-label="Messages">
            <MessageCircle size={20} />
          </Link>
          <Link to="/add-listing" className="btn-primary ml-1">
            <Plus size={17} /> Sell / List
          </Link>

          {user ? (
            <div className="relative ml-1" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-xl border border-ink-200 py-1.5 pl-1.5 pr-3 hover:bg-ink-50"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-900 text-xs font-bold text-white">{initials(user.name)}</span>
                <span className="max-w-[110px] truncate text-sm font-semibold">{user.name.split(' ')[0]}</span>
                <ChevronDown size={15} className="text-ink-500" />
              </button>
              {menuOpen && (
                <div role="menu" className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white py-2 shadow-card-hover">
                  <div className="border-b border-ink-100 px-4 pb-3 pt-1">
                    <p className="truncate text-sm font-bold">{user.name}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                  </div>
                  <Link role="menuitem" to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-ink-50">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <Link role="menuitem" to="/messages" className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-ink-50">
                    <MessageCircle size={16} /> Messages
                  </Link>
                  <button role="menuitem" onClick={handleLogout} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50">
                    <LogOut size={16} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/signup" className="btn-dark">Sign up</Link>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl hover:bg-ink-100 md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-ink-100 bg-white md:hidden">
          <nav className="container-page space-y-1 py-4" aria-label="Mobile">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `block rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-ink-100' : ''}`}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/dashboard?tab=favourites" className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold">
              Favourites <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs">{ids.length}</span>
            </Link>
            <Link to="/messages" className="block rounded-xl px-4 py-3 text-base font-semibold">Messages</Link>
            {user && <Link to="/dashboard" className="block rounded-xl px-4 py-3 text-base font-semibold">Dashboard</Link>}

            <div className="space-y-2 pt-3">
              <Link to="/add-listing" className="btn-primary w-full"><Plus size={17} /> Sell / List an item</Link>
              {user ? (
                <button onClick={handleLogout} className="btn-outline w-full"><LogOut size={16} /> Log out ({user.name.split(' ')[0]})</button>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/login" className="btn-outline"><User size={16} /> Log in</Link>
                  <Link to="/signup" className="btn-dark">Sign up</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
