import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { categories } from '../../data/categories';

interface MovieSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
  genre: string;
  onGenreChange: (value: string) => void;
  placeholder?: string;
}

function MovieSearch({
  search,
  onSearchChange,
  genre,
  onGenreChange,
  placeholder = 'Search movies...',
}: MovieSearchProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleClearFilters = () => {
    onSearchChange('');
    onGenreChange('All');
  };

  return (
    <section className="w-full space-y-4">
      <div className="flex gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-white/10 bg-surface px-4 py-3 transition focus-within:border-brand">
          <Search size={20} className="shrink-0 text-gray-400" />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={placeholder}
            aria-label="Search movies"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="shrink-0 text-gray-400 transition hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((previous) => !previous)}
          aria-expanded={filtersOpen}
          aria-controls="movie-filter-panel"
          className={[
            'flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition',
            filtersOpen
              ? 'border-brand bg-brand/10 text-brand'
              : 'border-white/10 bg-surface text-gray-300 hover:border-brand',
          ].join(' ')}
        >
          <SlidersHorizontal size={18} />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {filtersOpen && (
        <div
          id="movie-filter-panel"
          className="rounded-xl border border-white/10 bg-surface p-4"
        >
          <label
            htmlFor="movie-genre"
            className="mb-3 block text-sm font-semibold text-white"
          >
            Filter by Genre
          </label>

          <select
            id="movie-genre"
            value={genre}
            onChange={(event) => onGenreChange(event.target.value)}
            className="w-full rounded-lg border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none focus:border-brand"
          >
            <option value="All">All Genres</option>

            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-4 text-sm font-semibold text-brand hover:text-white"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default MovieSearch;
