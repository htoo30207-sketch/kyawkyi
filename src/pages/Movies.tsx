
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Film } from 'lucide-react';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNav from '../components/layout/BottomNav';
import MovieSearch from '../components/movie/MovieSearch';
import MovieGrid from '../components/movie/MovieGrid';

import { useMovies } from '../hooks/useMovies';
import { categories } from '../data/categories';
import type { Movie } from '../types/movie';

interface MoviesProps {
  onMovieClick?: (movieId: string) => void;
}

function Movies({ onMovieClick }: MoviesProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    movies,
    search,
    setSearch,
    genre,
    setGenre,
  } = useMovies();

  // Sync search state with URL query parameter.
  useEffect(() => {
    const query = searchParams.get('search') ?? '';

    if (query !== search) {
      setSearch(query);
    }
  }, [searchParams, search, setSearch]);

  // Handle movie search.
  function handleSearchChange(value: string) {
    setSearch(value);

    if (value.trim().length > 0) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  }

  // Handle movie selection.
  function handleMovieClick(movie: Movie) {
    if (onMovieClick) {
      onMovieClick(movie.id);
      return;
    }

    navigate(`/movies/${encodeURIComponent(movie.id)}`);
  }

  // Handle genre selection.
  function handleGenreChange(value: string) {
    setGenre(value);
    setSearch('');
    setSearchParams({});

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Header onSearch={handleSearchChange} />

      <main className="mx-auto min-h-screen max-w-7xl px-5 py-10">
        <section className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
              <Film size={25} className="text-brand" />
            </div>

            <div>
              <p className="text-sm font-medium text-brand">
                Explore Our Collection
              </p>

              <h1 className="text-3xl font-extrabold text-white">
                All Movies
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            Discover exciting movie stories and explore your
            favorite genres in one place.
          </p>
        </section>

        <section className="mb-8">
          <MovieSearch
            search={search}
            onSearchChange={handleSearchChange}
            genre={genre}
            onGenreChange={handleGenreChange}
          />
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-white">
              {genre === 'All' ? 'Browse Movies' : `${genre} Movies`}
            </h2>

            <span className="rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold text-brand">
              {movies.length} Movies
            </span>
          </div>

          <MovieGrid
            movies={movies}
            columns={5}
            onMovieClick={handleMovieClick}
            emptyTitle="No Movies Found"
            emptyDescription="Try another search term or choose a different genre."
          />
        </section>

        <section className="mt-14">
          <h2 className="mb-5 text-xl font-bold text-white">
            Popular Genres
          </h2>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleGenreChange(category.name)}
                className={[
                  'rounded-full border px-4 py-2 text-sm font-medium transition',
                  genre === category.name
                    ? 'border-brand bg-brand text-white'
                    : 'border-white/10 bg-surface text-gray-300 hover:border-brand hover:text-white',
                ].join(' ')}
              >
                {category.name}
              </button>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <BottomNav activePath="/movies" />
    </div>
  );
}

export default Movies;

