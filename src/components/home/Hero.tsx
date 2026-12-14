
import { Play, Search, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface HeroProps {
  onSearch?: (value: string) => void;
  onExplore?: () => void;
}

function Hero({ onSearch, onExplore }: HeroProps) {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = search.trim();

    if (!query) return;

    onSearch?.(query);
    setSearch('');

    if (!onSearch) {
      navigate(`/movies?search=${encodeURIComponent(query)}`);
    }
  }

  function handleExplore() {
    if (onExplore) {
      onExplore();
    } else {
      navigate('/movies');
    }
  }

  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand/20 via-background to-background" />

      <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-brand/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm font-medium text-purple-300">
            <Sparkles size={16} />
            Your Movie Recap Destination
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Discover Amazing
            <span className="block text-brand">
              Movie Stories
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-base leading-8 text-gray-400 sm:text-lg">
            Explore exciting movie recaps, unforgettable stories,
            fantasy adventures and amazing cinematic moments
            in one place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mb-6 flex max-w-lg gap-2 rounded-xl border border-white/10 bg-surface p-2"
          >
            <Search
              size={21}
              className="ml-2 mt-2 shrink-0 text-gray-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your favorite movies..."
              aria-label="Search movies"
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-gray-500"
            />

            <button
              type="submit"
              className="rounded-lg bg-brand px-5 py-2 font-semibold text-white transition hover:bg-brand-dark"
            >
              Search
            </button>
          </form>

          <button
            type="button"
            onClick={handleExplore}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-brand hover:bg-brand/10"
          >
            <Play size={18} />
            Explore Movies
          </button>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 rounded-3xl bg-brand/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-4 shadow-2xl">
            <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-purple-950 via-zinc-900 to-black">
              <FilmIcon />

              <p className="mt-6 text-3xl font-extrabold tracking-wider text-white">
                FREE RECUP
              </p>

              <p className="mt-2 text-sm tracking-[0.3em] text-purple-300">
                MOVIE STORIES
              </p>

              <div className="mt-8 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-5 py-3 text-sm text-gray-300">
                <Play size={16} className="fill-current" />
                Discover Your Next Story
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FilmIcon() {
  return (
    <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-purple-300/30 bg-purple-500/20 shadow-2xl shadow-purple-500/20">
      <Play
        size={48}
        className="ml-2 fill-purple-300 text-purple-300"
      />
    </div>
  );
}

export default Hero;

