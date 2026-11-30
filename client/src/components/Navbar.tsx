import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  userName?: string;
  onSearch?: (query: string) => void;
  onLogout?: () => void;
}

/**
 * Top navigation bar with the DevArena logo on the left,
 * a centered search bar, and a profile dropdown on the right.
 */
function Navbar({ userName = 'Account', onSearch, onLogout }: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isProfileOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProfileOpen]);

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) return;

    if (onSearch) {
      onSearch(trimmedQuery);
    } else {
      console.log('Search query:', trimmedQuery);
    }
  };

  const handleLogoutClick = () => {
    setIsProfileOpen(false);
    if (onLogout) {
      onLogout();
    }
  };

  const userInitial = userName.trim().charAt(0).toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0f1623]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 sm:px-6 md:grid-cols-3"
      >
        {/* Left: DevArena Logo */}
        <div className="flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <img
              src="/favicon.png"
              alt="DevArena"
              className="h-7 w-7 rounded-md"
            />
            <span className="text-base font-semibold tracking-tight text-slate-100">
              DevArena
            </span>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="mx-auto w-full max-w-md"
        >
          <label htmlFor="navbar-search" className="sr-only">
            Search DevArena
          </label>
          <div className="relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="navbar-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems, users..."
              className="w-full rounded-md border border-slate-800 bg-[#0d1320] py-1.5 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
          </div>
        </form>

        {/* Right: Profile Option */}
        <div ref={profileMenuRef} className="relative justify-self-end">
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-expanded={isProfileOpen}
            aria-haspopup="menu"
            aria-label="Open profile menu"
            className="flex items-center gap-2 rounded-full border border-slate-800 bg-[#0d1320] p-1 pr-2.5 text-sm text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-xs font-semibold text-sky-400">
              {userInitial}
            </span>
            <span className="hidden max-w-28 truncate text-sm font-medium sm:inline">
              {userName}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={`h-4 w-4 text-slate-400 transition-transform ${
                isProfileOpen ? 'rotate-180' : ''
              }`}
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {isProfileOpen && (
            <div
              role="menu"
              aria-label="Profile options"
              className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-800 bg-[#0f1623] py-1 shadow-lg"
            >
              <Link
                to="/profile"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="block px-4 py-2 text-sm text-slate-200 transition-colors hover:bg-slate-800/70 hover:text-white"
              >
                Profile
              </Link>
              <Link
                to="/settings"
                role="menuitem"
                onClick={() => setIsProfileOpen(false)}
                className="block px-4 py-2 text-sm text-slate-200 transition-colors hover:bg-slate-800/70 hover:text-white"
              >
                Settings
              </Link>
              <div className="my-1 border-t border-slate-800" />
              <button
                type="button"
                role="menuitem"
                onClick={handleLogoutClick}
                className="block w-full px-4 py-2 text-left text-sm text-rose-400 transition-colors hover:bg-slate-800/70 hover:text-rose-300"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
