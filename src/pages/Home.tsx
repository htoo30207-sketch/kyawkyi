import { useMemo } from 'react';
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
  const latestMovies = useMemo(
    () => getLatestMovies(movies),
    [],
  );

  const topRatedMovies = useMemo(
    () => getTopRatedMovies(movies),
    [],
  );

  function handleMovieClick(movieId: string) {
    onMovieClick?.(movieId);
  }

  function handleExplore() {
    document.getElementById('latest-movies')?.scrollIntoView({
      behavior: 'smooth',
    });
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Header onSearch={onSearch} />

      <Hero
        onSearch={onSearch}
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
