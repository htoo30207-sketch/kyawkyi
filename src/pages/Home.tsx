
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNav from '../components/layout/BottomNav';

import Hero from '../components/home/Hero';
import FeaturedMovies from '../components/home/FeaturedMovies';
import MovieSections from '../components/home/MovieSections';

import { movies, featuredMovies } from '../data/movies';

import {
  getLatestMovies,
  getTopRatedMovies,
} from '../utils/helpers';

interface HomeProps {
  onMovieClick?: (movieId: string) => void;
  onSearch?: (value: string) => void;
}

function Home({ onMovieClick, onSearch }: HomeProps) {
  const navigate = useNavigate();

  const latestMovies = useMemo(
    () => getLatestMovies(movies),
    [],
  );

  const topRatedMovies = useMemo(
    () => getTopRatedMovies(movies),
    [],
  );

  function handleMovieClick(movieId: string) {
    if (onMovieClick) {
      onMovieClick(movieId);
      return;
    }

    navigate(`/movies/${encodeURIComponent(movieId)}`);
  }

  function handleSearch(value: string) {
    const query = value.trim();

    if (!query) return;

    if (onSearch) {
      onSearch(query);
      return;
    }

    navigate(`/movies?search=${encodeURIComponent(query)}`);
  }

  function handleExplore() {
    document.getElementById('latest-movies')?.scrollIntoView({
      behavior: 'smooth',
    });
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Header onSearch={handleSearch} />

      <Hero
        onSearch={handleSearch}
        onExplore={handleExplore}
      />

      <FeaturedMovies
        movies={featuredMovies}
        onMovieClick={(movie) => handleMovieClick(movie.id)}
      />

      <div id="latest-movies">
        <MovieSections
          title="Latest Movies"
          subtitle="Recently added"
          movies={latestMovies}
          onMovieClick={(movie) => handleMovieClick(movie.id)}
        />
      </div>

      <MovieSections
        title="Top Rated Movies"
        subtitle="Popular picks"
        movies={topRatedMovies}
        onMovieClick={(movie) => handleMovieClick(movie.id)}
      />

      <Footer />

      <BottomNav activePath="/" />
    </div>
  );
}

export default Home;

