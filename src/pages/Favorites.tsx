
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../types/movie';
import { movies as movieData } from '../data/movies';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNav from '../components/layout/BottomNav';
import MovieGrid from '../components/movie/MovieGrid';

interface FavoritesProps {
  onMovieClick?: (movieId: string) => void;
}

const STORAGE_KEY = 'free-recup-favorites';

function Favorites({ onMovieClick }: FavoritesProps) {
  const navigate = useNavigate();

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    const loadFavorites = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
          setFavoriteIds([]);
          return;
        }

        const parsed: unknown = JSON.parse(saved);

        if (
          Array.isArray(parsed) &&
          parsed.every((id) => typeof id === 'string')
        ) {
          setFavoriteIds(parsed);
        } else {
          setFavoriteIds([]);
        }
      } catch {
        setFavoriteIds([]);
      }
    };

    loadFavorites();

    window.addEventListener('storage', loadFavorites);

    window.addEventListener('focus', loadFavorites);

    return () => {
      window.removeEventListener('storage', loadFavorites);
      window.removeEventListener('focus', loadFavorites);
    };
  }, []);

  const favoriteMovies: Movie[] = movieData.filter((movie) =>
    favoriteIds.includes(movie.id),
  );

  const handleMovieClick = (movie: Movie) => {
    if (onMovieClick) {
      onMovieClick(movie.id);
      return;
    }

    navigate(`/movies/${encodeURIComponent(movie.id)}`);
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <Header />

      <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <Heart
                size={25}
                className="fill-red-500 text-red-500"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-red-400">
                Your Personal Collection
              </p>

              <h1 className="text-3xl font-extrabold">
                My Favorites
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            Keep your favorite movie stories together
            and find them whenever you want.
          </p>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            Saved Movies
          </h2>

          <span className="rounded-full bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400">
            {favoriteMovies.length} Movies
          </span>
        </div>

        <MovieGrid
          movies={favoriteMovies}
          columns={5}
          onMovieClick={handleMovieClick}
          emptyTitle="No Favorite Movies Yet"
          emptyDescription="Your saved movies will appear here when you add them to your favorites."
        />
      </main>

      <Footer />

      <BottomNav activePath="/favorites" />
    </div>
  );
}

export default Favorites;

