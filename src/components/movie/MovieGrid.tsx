import type { Movie } from '../../types/movie';
import MovieCard from './MovieCard';
import EmptyState from '../common/EmptyState';

interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  onMovieClick?: (movie: Movie) => void;
  emptyTitle?: string;
  emptyDescription?: string;
  columns?: 2 | 3 | 4 | 5 | 6;
}

const columnStyles = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  6: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
};

function MovieGrid({
  movies,
  loading = false,
  onMovieClick,
  emptyTitle = 'No movies found',
  emptyDescription = 'Try searching with another title or category.',
  columns = 5,
}: MovieGridProps) {
  if (loading) {
    return (
      <div className={`grid ${columnStyles[columns]} gap-5`}>
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse"
            aria-hidden="true"
          >
            <div className="aspect-[2/3] rounded-2xl bg-surface" />
            <div className="mt-3 h-4 w-3/4 rounded bg-surface" />
            <div className="mt-2 h-3 w-1/2 rounded bg-surface" />
          </div>
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        icon="search"
      />
    );
  }

  return (
    <div className={`grid ${columnStyles[columns]} gap-5`}>
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={onMovieClick}
        />
      ))}
    </div>
  );
}

export default MovieGrid;
