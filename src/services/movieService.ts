
import { movies } from '../data/movies';
import type { Movie } from '../types/movie';

export function getAllMovies(): Movie[] {
  return movies;
}

export function getMovieById(id: string): Movie | undefined {
  return movies.find((movie) => movie.id === id);
}

export function getFeaturedMovies(): Movie[] {
  return movies.filter((movie) => movie.featured === true);
}

export function getMoviesByGenre(genre: string): Movie[] {
  return movies.filter((movie) =>
    movie.genre.some(
      (item) => item.toLowerCase() === genre.toLowerCase(),
    ),
  );
}

export function getMoviesByYear(year: number): Movie[] {
  return movies.filter((movie) => movie.releaseYear === year);
}

export function getMovieCount(): number {
  return movies.length;
}
