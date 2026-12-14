
import type { Movie } from '../types/movie';

export const movies: Movie[] = [
  {
    id: 'movie-001',
    title: 'The Last Kingdom',
    description: 'A powerful story of survival, courage and revenge.',
    poster: 'https://placehold.co/600x900/18181b/a78bfa?text=Movie+1',
    releaseYear: 2025,
    genre: ['Action', 'Adventure'],
    rating: 8.5,
    language: 'English',
    featured: true,
  },
  {
    id: 'movie-002',
    title: 'Shadow Hunter',
    description: 'A mysterious journey filled with danger and secrets.',
    poster: 'https://placehold.co/600x900/18181b/a78bfa?text=Movie+2',
    releaseYear: 2024,
    genre: ['Fantasy', 'Action'],
    rating: 8.2,
    language: 'Chinese',
  },
  {
    id: 'movie-003',
    title: 'Dragon Legend',
    description: 'An epic fantasy adventure about a legendary hero.',
    poster: 'https://placehold.co/600x900/18181b/a78bfa?text=Movie+3',
    releaseYear: 2025,
    genre: ['Fantasy', 'Animation'],
    rating: 9.0,
    language: 'Chinese',
  },
  {
    id: 'movie-004',
    title: 'Silent Revenge',
    description: 'A thrilling revenge story with unexpected twists.',
    poster: 'https://placehold.co/600x900/18181b/a78bfa?text=Movie+4',
    releaseYear: 2023,
    genre: ['Action', 'Thriller'],
    rating: 8.7,
    language: 'Korean',
  },
];

export const featuredMovies = movies.filter(
  (movie) => movie.featured === true,
);
