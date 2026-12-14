
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  Play,
  Star,
} from 'lucide-react';

import { movies } from '../data/movies';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BottomNav from '../components/layout/BottomNav';

const STORAGE_KEY = 'free-recup-favorites';

function MovieDetail() {
  const { id } = useParams<{ id: string }>();

  const movie = movies.find((item) => item.id === id);

  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (!movie) return;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        setIsFavorite(false);
        return;
      }

      const parsed: unknown = JSON.parse(saved);

      if (
        Array.isArray(parsed) &&
        parsed.every((item) => typeof item === 'string')
      ) {
        setIsFavorite(parsed.includes(movie.id));
      } else {
        setIsFavorite(false);
      }
    } catch {
      setIsFavorite(false);
    }
  }, [movie]);

  function handleFavoriteToggle() {
    if (!movie) return;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = saved ? JSON.parse(saved) : [];

      const favoriteIds: string[] =
        Array.isArray(parsed) &&
        parsed.every((item) => typeof item === 'string')
          ? parsed
          : [];

      let updatedFavorites: string[];

      if (favoriteIds.includes(movie.id)) {
        updatedFavorites = favoriteIds.filter(
          (favoriteId) => favoriteId !== movie.id,
        );
        setIsFavorite(false);
      } else {
        updatedFavorites = [...favoriteIds, movie.id];
        setIsFavorite(true);
      }

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedFavorites),
      );
    } catch {
      setIsFavorite(false);
    }
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background text-white">
        <Header />

        <main className="mx-auto flex min-h-[65vh] max-w-5xl flex-col items-center justify-center px-5 text-center">
          <h1 className="text-3xl font-extrabold">
            Movie Not Found
          </h1>

          <p className="mt-3 text-gray-400">
            ဒီရုပ်ရှင်ကို ရှာမတွေ့ပါ။
          </p>

          <Link
            to="/movies"
            className="mt-6 rounded-xl bg-red-500 px-6 py-3 font-bold text-white transition hover:bg-red-600"
          >
            Browse Movies
          </Link>
        </main>

        <Footer />
        <BottomNav activePath="/movies" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <Header />

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-8">
        <Link
          to="/movies"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Movies
        </Link>

        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-900">
          {movie.backdrop && (
            <div className="absolute inset-0">
              <img
                src={movie.backdrop}
                alt=""
                className="h-full w-full object-cover opacity-20"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/90 to-gray-950/50" />
            </div>
          )}

          <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[260px_1fr]">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={movie.poster}
                alt={movie.title}
                className="aspect-[2/3] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-4 flex flex-wrap gap-2">
                {movie.genre.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
                {movie.title}
              </h1>

              {movie.originalTitle && (
                <p className="mt-2 text-sm text-gray-400">
                  {movie.originalTitle}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-300">
                <span className="flex items-center gap-2">
                  <Calendar size={17} />
                  {movie.releaseYear}
                </span>

                {movie.duration && (
                  <span className="flex items-center gap-2">
                    <Clock size={17} />
                    {movie.duration}
                  </span>
                )}

                {movie.rating !== undefined && (
                  <span className="flex items-center gap-2 text-yellow-400">
                    <Star
                      size={17}
                      className="fill-yellow-400"
                    />
                    {movie.rating}
                  </span>
                )}
              </div>

              <p className="mt-7 max-w-3xl text-sm leading-8 text-gray-300 sm:text-base">
                {movie.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {movie.videoUrl ? (
                  <a
                    href={movie.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3 font-bold text-white transition hover:bg-red-600"
                  >
                    <Play size={19} fill="currentColor" />
                    Watch Now
                  </a>
                ) : (
                  <span className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-gray-400">
                    Video Coming Soon
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleFavoriteToggle}
                  aria-pressed={isFavorite}
                  className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-bold transition ${
                    isFavorite
                      ? 'border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20'
                      : 'border-white/20 text-white hover:bg-white/10'
                  }`}
                >
                  <Heart
                    size={19}
                    className={isFavorite ? 'fill-current' : ''}
                  />
                  {isFavorite
                    ? 'Remove from Favorites'
                    : 'Add to Favorites'}
                </button>

                {movie.trailerUrl && (
                  <a
                    href={movie.trailerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                  >
                    Watch Trailer
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">
            Movie Information
          </h2>

          <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">
                Release Year
              </p>
              <p className="mt-1 font-semibold">
                {movie.releaseYear}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Genre
              </p>
              <p className="mt-1 font-semibold">
                {movie.genre.join(', ')}
              </p>
            </div>

            {movie.language && (
              <div>
                <p className="text-sm text-gray-500">
                  Language
                </p>
                <p className="mt-1 font-semibold">
                  {movie.language}
                </p>
              </div>
            )}

            {movie.country && (
              <div>
                <p className="text-sm text-gray-500">
                  Country
                </p>
                <p className="mt-1 font-semibold">
                  {movie.country}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav activePath="/movies" />
    </div>
  );
}

export default MovieDetail;

