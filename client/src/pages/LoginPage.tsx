import { useState, type SubmitEvent } from 'react';
import { Link } from 'react-router-dom';

const inputClass =
  'w-full rounded-md border border-slate-800 bg-[#0d1320] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400';

function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!identifier.trim() || !password) {
      setError('Please enter your username or email and password.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    // TODO: Connect to backend /api/auth/login
    console.log('Login payload:', { identifier: identifier.trim(), password });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090d16] px-4 py-12">
      <div className="w-full max-w-95">
        <div className="mb-8 flex items-center gap-2.5">
          <img src="/favicon.png" alt="DevArena" className="h-7 w-7 rounded-md" />
          <span className="text-base font-semibold tracking-tight text-slate-100">
            DevArena
          </span>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-[#0f1623] p-6 shadow-sm">
          <div className="mb-6">
            <h1 className="text-lg font-semibold tracking-tight text-slate-100">
              Sign in
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Enter your credentials to continue.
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
            <div>
              <label
                htmlFor="login-identifier"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Username or email
              </label>
              <input
                id="login-identifier"
                type="text"
                name="identifier"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
                required
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="login-password"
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
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                minLength={6}
                className={inputClass}
                required
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-md bg-sky-500 px-3 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-[#0f1623]"
            >
              Sign in
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-sm text-slate-400">
          New to DevArena?{' '}
          <Link
            to="/signup"
            className="font-medium text-sky-400 hover:text-sky-300"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
