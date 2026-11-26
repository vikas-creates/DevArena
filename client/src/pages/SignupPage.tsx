import { useState, type SubmitEvent } from 'react';
import { Link } from 'react-router-dom';
import {SignupPayload} from '../types/auth.types';
import {useNavigate} from 'react-router-dom';
import {signup} from '../services/auth.service';

const inputClass =
  'w-full rounded-md border border-slate-800 bg-[#0d1320] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400';

const labelClass = 'mb-1.5 block text-xs font-medium text-slate-300';

function SignupPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<SignupPayload>({
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    phoneNumber: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof SignupPayload, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.userName.trim() ||
      !formData.email.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.password
    ) {
      setError('All fields are required.');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      setIsLoading(false);
      return;
    }

    // TODO: Connect to backend /api/auth/signup
    try {
      console.log('Signup payload:', formData);
      await signup(formData);
    } catch (err) {
      setError('An error occurred during signup. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090d16] px-4 py-12">
      <div className="w-full max-w-105">
        <div className="mb-8 flex items-center gap-2.5">
          <img src="/favicon.png" alt="DevArena" className="h-7 w-7 rounded-md" />
          <span className="text-base font-semibold tracking-tight text-slate-100">
            DevArena
          </span>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-[#0f1623] p-6 shadow-sm">
          <div className="mb-6">
            <h1 className="text-lg font-semibold tracking-tight text-slate-100">
              Create your account
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Set up your profile to get started.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="signup-firstName" className={labelClass}>
                  First name
                </label>
                <input
                  id="signup-firstName"
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  placeholder="John"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label htmlFor="signup-lastName" className={labelClass}>
                  Last name
                </label>
                <input
                  id="signup-lastName"
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  placeholder="Doe"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="signup-userName" className={labelClass}>
                Username
              </label>
              <input
                id="signup-userName"
                type="text"
                name="userName"
                autoComplete="username"
                value={formData.userName}
                onChange={(e) => handleChange('userName', e.target.value)}
                placeholder="johndoe"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="signup-email" className={labelClass}>
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="signup-mobileNumber" className={labelClass}>
                Phone number
              </label>
              <input
                id="signup-mobileNumber"
                type="tel"
                name="phoneNumber"
                autoComplete="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                placeholder="+1 555 010 9999"
                minLength={10}
                maxLength={15}
                className={inputClass}
                required
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="signup-password"
                  className="block text-xs font-medium text-slate-300"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-xs text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                className={inputClass}
                required
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0f1623]"
              disabled={isLoading}
            >
              Create account
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-sky-400 hover:text-sky-300"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export default SignupPage;
