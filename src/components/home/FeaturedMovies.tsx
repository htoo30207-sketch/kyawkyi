
import { ArrowRight, Play, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/movie';
import Card from '../common/Card';
import EmptyState from '../common/EmptyState';

interface FeaturedMoviesProps {
  movies: Movie[];
  onMovieClick?: (movie: Movie) => void;
  onViewAll?: () => void;
}

function FeaturedMovies({
  movies,
  onMovieClick,
  onViewAll,
}: FeaturedMoviesProps) {
  const navigate = useNavigate();

  function handleViewAll() {
    if (onViewAll) {
      onViewAll();
    } else {
      navigate('/movies');
    }
  }

  function handleMovieClick(movie: Movie) {
    if (onMovieClick) {
      onMovieClick(movie);
    } else {
      navigate(`/movies/${encodeURIComponent(movie.id)}`);
    }
  }

  if (movies.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-5 py-12">
        <EmptyState
          title="No featured movies"
          description="Featured movies will appear here when available."
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-14">
      <div className="mb-7 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
            Handpicked for you
          </p>

          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Featured Movies
          </h2>
        </div>

        <button
          type="button"
          onClick={handleViewAll}
          className="flex shrink-0 items-center gap-2 text-sm font-semibold text-brand transition hover:text-white"
        >
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((movie) => (
          <Card
            key={movie.id}
            hover
            padding="none"
            className="group cursor-pointer overflow-hidden"
            onClick={() => handleMovieClick(movie)}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={movie.backdrop || movie.poster}
                alt={movie.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <span className="mb-2 inline-block rounded-md bg-brand px-2 py-1 text-xs font-bold text-white">
                    FEATURED
                  </span>

                  <h3 className="text-xl font-bold text-white">
                    {movie.title}
                  </h3>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-lg transition group-hover:scale-110">
                  <Play size={19} fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                <span>{movie.releaseYear}</span>

                {movie.rating !== undefined && (
                  <span className="flex items-center gap-1 text-yellow-400">
                    <Star size={15} fill="currentColor" />
                    {movie.rating.toFixed(1)}
                  </span>
                )}

                {movie.language && (
                  <span>{movie.language}</span>
                )}
              </div>

              <p className="line-clamp-2 text-sm leading-6 text-gray-400">
                {movie.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {movie.genre.slice(0, 3).map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default FeaturedMovies;
