import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import FormField from '../components/ui/FormField';
import PasswordInput from '../components/auth/PasswordInput';
import useForm from '../hooks/useForm';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validators';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';
  const [loading, setLoading] = useState(false);
  const { errors, bind, handleSubmit } = useForm({ email: '', password: '' }, validateLogin);

  if (user && !loading) return <Navigate to={redirectTo} replace />;

  const onValid = async (values) => {
    setLoading(true);
    await login(values);
    navigate(redirectTo, { replace: true });
  };

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Welcome back</h1>
      <p className="mt-2 text-ink-500">Log in to manage your listings, favourites and messages.</p>
      {location.state?.from && (
        <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">Please log in to continue.</p>
      )}

      <form onSubmit={handleSubmit(onValid)} noValidate className="mt-8 space-y-5">
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input {...bind('email')} type="email" autoComplete="email" placeholder="you@example.com" className={`input ${errors.email ? 'input-error' : ''}`} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password}>
          <PasswordInput {...bind('password')} error={errors.password} autoComplete="current-password" placeholder="Your password" />
        </FormField>
        <button type="submit" disabled={loading} className="btn-primary btn-lg w-full">
          {loading ? <><Loader2 size={18} className="animate-spin" /> Logging in…</> : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        New to Buy N Rent?{' '}
        <Link to="/signup" state={location.state} className="font-bold text-brand-600 hover:text-brand-700">Create an account</Link>
      </p>
      <p className="mt-4 rounded-xl bg-ink-50 px-4 py-3 text-center text-xs text-ink-500">
        Demo: any valid email and a password of 6+ characters will work.
      </p>
    </div>
  );
}
