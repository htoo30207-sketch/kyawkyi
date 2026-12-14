import { ArrowRight, Star, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/movie';

interface MovieSectionsProps {
  title: string;
  movies: Movie[];
  subtitle?: string;
  onMovieClick?: (movie: Movie) => void;
  onViewAll?: () => void;
}

function MovieSections({
  title,
  movies,
  subtitle,
  onMovieClick,
  onViewAll,
}: MovieSectionsProps) {
  const navigate = useNavigate();

  const handleViewAll = () => {
    if (onViewAll) {
      onViewAll();
    } else {
      navigate('/movies');
    }
  };

  const handleMovieClick = (movie: Movie) => {
    if (onMovieClick) {
      onMovieClick(movie);
    } else {
      navigate(`/movies/${encodeURIComponent(movie.id)}`);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          {subtitle && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand">
              {subtitle}
            </p>
          )}

          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleViewAll}
          className="flex shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:text-white"
        >
          View All
          <ArrowRight size={18} />
        </button>
      </div>

      {movies.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-surface/50 px-5 py-12 text-center">
          <p className="text-gray-400">
            No movies available in this section.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie) => (
            <button
              key={movie.id}
              type="button"
              onClick={() => handleMovieClick(movie)}
              className="group min-w-0 text-left"
            >
              <div className="relative mb-3 aspect-[2/3] overflow-hidden rounded-xl border border-white/10 bg-surface">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

                {movie.rating !== undefined && (
                  <div className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-black/75 px-2 py-1 text-xs font-bold text-yellow-400">
                    <Star size={12} fill="currentColor" />
                    {movie.rating.toFixed(1)}
                  </div>
                )}
              </div>

              <h3 className="line-clamp-1 font-semibold text-white transition group-hover:text-brand">
                {movie.title}
              </h3>

              <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                <span>{movie.releaseYear}</span>

                {movie.duration && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {movie.duration}
                    </span>
                  </>
                )}
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {movie.genre.slice(0, 2).map((genre) => (
                  <span
                    key={genre}
                    className="rounded bg-white/5 px-2 py-1 text-[10px] text-gray-400"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieSections;
