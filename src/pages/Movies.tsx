
```tsx
import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Film } from 'lucide-react';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNav from '../components/layout/BottomNav';
import MovieSearch from '../components/movie/MovieSearch';
import MovieGrid from '../components/movie/MovieGrid';

import { useMovies } from '../hooks/useMovies';
import { categories } from '../data/categories';
import type { Movie } from '../types/movie';

interface MoviesProps {
  onMovieClick?: (movieId: string) => void;
}

function Movies({ onMovieClick }: MoviesProps) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    movies,
    search,
    setSearch,
    genre,
    setGenre,
  } = useMovies();

  useEffect(() => {
    const query = searchParams.get('search') || '';

    if (query !== search) {
      setSearch(query);
    }
  }, [searchParams, search, setSearch]);

  function handleSearchChange(value: string) {
    setSearch(value);

    if (value.trim()) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  }

  function handleMovieClick(movie: Movie) {
    if (onMovieClick) {
      onMovieClick(movie.id);
      return;
    }

    navigate(`/movies/${encodeURIComponent(movie.id)}`);
  }

  function handleGenreChange(value: string) {
    setGenre(value);
    setSearch('');
    setSearchParams({});

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Header onSearch={handleSearchChange
