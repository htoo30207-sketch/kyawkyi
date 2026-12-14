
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
    let result: Movie[] = [...movieData];

    const searchTerm = search.trim();

    if (searchTerm) {
      result = searchMovies(result, searchTerm);
    }

    if (genre !== 'All') {
      result = result.filter((movie) =>
        movie.genre.some(
          (item) => item.toLowerCase() === genre.toLowerCase(),
        ),
      );
    }

    switch (sortBy) {
      case 'latest':
        result = getLatestMovies(result);
        break;

      case 'rating':
        result = getTopRatedMovies(result);
        break;

      case 'title':
        result = [...result].sort((a, b) =>
          a.title.localeCompare(b.title),
        );
        break;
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
