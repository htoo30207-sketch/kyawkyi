
import { useMemo, useState } from 'react';
import type { Movie } from '../types/movie';
import { movies as movieData } from '../data/movies';
import {
  getLatestMovies,
  getTopRatedMovies,
  searchMovies,
} from '../utils/helpers';

export function useMovies() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sortBy, setSortBy] = useState<
    'latest' | 'rating' | 'title'
  >('latest');

  const filteredMovies = useMemo(() => {
    let result: Movie[] = searchMovies(movieData, search);

    if (genre !== 'All') {
      result = result.filter((movie) =>
        movie.genre.includes(genre),
      );
    }

    if (sortBy === 'latest') {
      result = getLatestMovies(result);
    } else if (sortBy === 'rating') {
      result = getTopRatedMovies(result);
    } else {
      result = [...result].sort((a, b) =>
        a.title.localeCompare(b.title),
      );
    }

    return result;
  }, [search, genre, sortBy]);

  return {
    movies: filteredMovies,
    search,
    setSearch,
    genre,
    setGenre,
    sortBy,
    setSortBy,
  };
}

export default useMovies;
