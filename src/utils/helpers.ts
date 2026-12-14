
import type { Movie } from '../types/movie';

export function truncateText(
  text: string,
  maxLength: number,
): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trim()}...`;
}

export function formatYear(year: number): string {
  return String(year);
}

export function formatRating(rating?: number): string {
  if (rating === undefined || Number.isNaN(rating)) {
    return 'N/A';
  }

  return rating.toFixed(1);
}

export function searchMovies(
  movies: Movie[],
  query: string,
): Movie[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return movies;
  }

  return movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(normalizedQuery) ||
      movie.description.toLowerCase().includes(normalizedQuery) ||
      movie.genre.some((genre) =>
        genre.toLowerCase().includes(normalizedQuery),
      )
    );
  });
}

export function getLatestMovies(movies: Movie[]): Movie[] {
  return [...movies].sort(
    (a, b) => b.releaseYear - a.releaseYear,
  );
}

export function getTopRatedMovies(movies: Movie[]): Movie[] {
  return [...movies].sort(
    (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
  );
}
