import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import FormField from '../components/ui/FormField';
import PasswordInput from '../components/auth/PasswordInput';
import useForm from '../hooks/useForm';
import { useAuth } from '../context/AuthContext';
import { validateSignup } from '../utils/validators';

export default function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';
  const [loading, setLoading] = useState(false);
  const { values, errors, set, bind, handleSubmit } = useForm(
    { name: '', email: '', phone: '', password: '', confirm: '', agree: false },
    validateSignup
  );

  if (user && !loading) return <Navigate to={redirectTo} replace />;

  const onValid = async (v) => {
    setLoading(true);
    await signup(v);
    navigate(redirectTo, { replace: true });
  };

  const field = (name) => `input ${errors[name] ? 'input-error' : ''}`;

  return (
    <div>
      <h1 className="text-3xl font-extrabold">Create your account</h1>
      <p className="mt-2 text-ink-500">Buy, rent and sell with one free account.</p>

      <form onSubmit={handleSubmit(onValid)} noValidate className="mt-8 space-y-5">
        <FormField label="Full name" htmlFor="name" error={errors.name}>
          <input {...bind('name')} autoComplete="name" placeholder="Aarav Sharma" className={field('name')} />
        </FormField>
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input {...bind('email')} type="email" autoComplete="email" placeholder="you@example.com" className={field('email')} />
        </FormField>
        <FormField label="Mobile number" htmlFor="phone" error={errors.phone}>
          <div className="flex gap-2">
            <span className="grid shrink-0 place-items-center rounded-xl border border-ink-200 bg-ink-50 px-3 text-sm font-semibold text-ink-600">+91</span>
            <input {...bind('phone')} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98765 43210" className={field('phone')} />
          </div>
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Password" htmlFor="password" error={errors.password} hint="8+ characters, letters and numbers">
            <PasswordInput {...bind('password')} error={errors.password} autoComplete="new-password" />
          </FormField>
          <FormField label="Confirm password" htmlFor="confirm" error={errors.confirm}>
            <PasswordInput {...bind('confirm')} error={errors.confirm} autoComplete="new-password" />
          </FormField>
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-600">
            <input
              type="checkbox"
              id="agree"
              checked={values.agree}
              onChange={(e) => set('agree', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-ink-300 accent-brand-600"
            />
            <span>I agree to the Terms of Use and Privacy Policy.</span>
          </label>
          {errors.agree && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.agree}</p>}
        </div>

        <button type="submit" disabled={loading} className="btn-primary btn-lg w-full">
          {loading ? <><Loader2 size={18} className="animate-spin" /> Creating account…</> : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-500">
        Already have an account?{' '}
        <Link to="/login" state={location.state} className="font-bold text-brand-600 hover:text-brand-700">Log in</Link>
      </p>
    </div>
  );
}
