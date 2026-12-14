
import { Film, Search, Menu, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  onSearch?: (value: string) => void;
}

function Header({ onSearch }: HeaderProps) {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(search.trim());
    setMenuOpen(false);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
          aria-label="Free Recup Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
            <Film size={23} className="text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-white">
            Free <span className="text-brand">Recup</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-white transition hover:text-brand"
          >
            Home
          </Link>

          <Link
            to="/movies"
            className="text-sm font-medium text-gray-400 transition hover:text-white"
          >
            Movies
          </Link>

          <Link
            to="/favorites"
            className="text-sm font-medium text-gray-400 transition hover:text-white"
          >
            Favorites
          </Link>
        </nav>

        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 items-center gap-2 rounded-xl border border-white/10 bg-surface px-3 py-2 sm:flex"
        >
          <Search size={18} className="shrink-0 text-gray-400" />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search movies..."
            aria-label="Search movies"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />

          <button
            type="submit"
            className="text-sm font-semibold text-brand hover:text-white"
          >
            Search
          </button>
        </form>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-background px-4 py-4 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-5 flex items-center gap-2 rounded-xl border border-white/10 bg-surface px-3 py-3"
          >
            <Search size={18} className="shrink-0 text-gray-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search movies..."
              aria-label="Search movies"
              className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />

            <button
              type="submit"
              className="text-sm font-semibold text-brand"
            >
              Search
            </button>
          </form>

          <nav className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={closeMenu}
              className="text-sm font-medium text-white"
            >
              Home
            </Link>

            <Link
              to="/movies"
              onClick={closeMenu}
              className="text-sm font-medium text-gray-400"
            >
              Movies
            </Link>

            <Link
              to="/favorites"
              onClick={closeMenu}
              className="text-sm font-medium text-gray-400"
            >
              Favorites
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
