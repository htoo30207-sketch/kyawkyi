
import type { Movie } from '../types/movie';

export function truncateText(
  text: string,
  maxLength: number,
): string {
  if (maxLength <= 0) {
    return '';
  }

  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trim()}...`;
}

export function formatYear(year: number): string {
  return String(year);
}

export function formatRating(rating?: number): string {
  if (
    rating === undefined ||
    !Number.isFinite(rating)
  ) {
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
    const searchableFields = [
      movie.title,
      movie.originalTitle ?? '',
      movie.description ?? '',
      movie.language ?? '',
      movie.country ?? '',
      ...movie.genre,
    ];

    return searchableFields.some((field) =>
      field.toLowerCase().includes(normalizedQuery),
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
