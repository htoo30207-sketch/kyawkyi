import { Film, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onSearch?: (value: string) => void;
}

function Header({ onSearch }: HeaderProps) {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(search.trim());
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="Free Recup Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
            <Film size={23} className="text-white" />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-white">
            Free <span className="text-brand">Recup</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          <a
            href="/"
            className="text-sm font-medium text-white transition hover:text-brand"
          >
            Home
          </a>

          <a
            href="/movies"
            className="text-sm font-medium text-gray-400 transition hover:text-white"
          >
            Movies
          </a>

          <a
            href="/favorites"
            className="text-sm font-medium text-gray-400 transition hover:text-white"
          >
            Favorites
          </a>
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
          <nav className="flex flex-col gap-4">
            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-white"
            >
              Home
            </a>

            <a
              href="/movies"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-400"
            >
              Movies
            </a>

            <a
              href="/favorites"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-400"
            >
              Favorites
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
