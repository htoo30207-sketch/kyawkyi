import {
  Play,
  Star,
  Clock,
  Calendar,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/movie';

interface MovieCardProps {
  movie: Movie;
  onClick?: (movie: Movie) => void;
}

function MovieCard({ movie, onClick }: MovieCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    } else {
      navigate(`/movies/${encodeURIComponent(movie.id)}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`View details for ${movie.title}`}
      className="group w-full min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-surface text-left transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl hover:shadow-brand/10"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-900">
        <img
          src={movie.poster}
          alt={movie.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {movie.rating !== undefined && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1.5 text-sm font-bold text-yellow-400">
            <Star size={14} fill="currentColor" />
            {movie.rating.toFixed(1)}
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl">
            <Play size={25} fill="currentColor" />
          </span>
        </div>

        {movie.featured && (
          <span className="absolute bottom-3 left-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold text-white">
            FEATURED
          </span>
        )}
      </div>

      <div className="p-4">
        <h3 className="line-clamp-1 text-base font-bold text-white transition group-hover:text-brand">
          {movie.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Calendar size={13} />
            {movie.releaseYear}
          </span>

          {movie.duration && (
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {movie.duration}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-5 text-gray-400">
          {movie.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {movie.genre.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-md bg-white/5 px-2 py-1 text-xs text-gray-400"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export default MovieCard;
