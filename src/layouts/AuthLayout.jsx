import { Outlet } from 'react-router-dom';
import { ShieldCheck, Tag, KeyRound } from 'lucide-react';
import Logo from '../components/ui/Logo';
import SmartImage from '../components/ui/SmartImage';

const POINTS = [
  { icon: Tag, text: 'List a home or an item in under five minutes' },
  { icon: KeyRound, text: 'Rent by the day, week or month' },
  { icon: ShieldCheck, text: 'Verified sellers and saved favourites' },
];

export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <Outlet />
        </div>
        <p className="text-center text-xs text-ink-400">Prototype: sign-in is simulated and nothing is sent to a server.</p>
      </div>

      <aside className="relative hidden overflow-hidden bg-ink-900 lg:block">
        <SmartImage
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          alt=""
          category="houses"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-14">
          <h2 className="max-w-md text-4xl font-extrabold leading-tight text-white">Everything you need to buy, rent and sell.</h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-ink-200">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10"><Icon size={18} /></span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
