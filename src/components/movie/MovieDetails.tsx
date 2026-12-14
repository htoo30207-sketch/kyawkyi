import {
  ArrowLeft,
  Star,
  Calendar,
  Clock,
  Play,
  Globe,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../../types/movie';

interface MovieDetailsProps {
  movie: Movie;
  onBack?: () => void;
  onPlay?: (movie: Movie) => void;
}

function MovieDetails({
  movie,
  onBack,
  onPlay,
}: MovieDetailsProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/movies');
    }
  };

  const handlePlay = () => {
    if (onPlay) {
      onPlay(movie);
    } else {
      navigate(`/movies/${encodeURIComponent(movie.id)}/watch`);
    }
  };

  return (
    <main className="min-h-screen bg-background text-white">
      <div className="relative min-h-[420px] overflow-hidden">
        <img
          src={movie.backdrop || movie.poster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />

        <div className="relative mx-auto max-w-7xl px-5 py-8">
          <button
            type="button"
            onClick={handleBack}
            className="mb-10 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="grid items-end gap-8 md:grid-cols-[260px_1fr]">
            <img
              src={movie.poster}
              alt={movie.title}
              className="mx-auto w-full max-w-[260px] rounded-2xl border border-white/10 shadow-2xl"
            />

            <div className="pb-4">
              {movie.featured && (
                <span className="mb-4 inline-block rounded-md bg-brand px-3 py-1 text-xs font-bold">
                  FEATURED MOVIE
                </span>
              )}

              <h1 className="mb-4 text-3xl font-extrabold sm:text-5xl">
                {movie.title}
              </h1>

              {movie.originalTitle && (
                <p className="mb-4 text-gray-400">
                  {movie.originalTitle}
                </p>
              )}

              <div className="mb-6 flex flex-wrap items-center gap-5 text-sm text-gray-300">
                <span className="flex items-center gap-2">
                  <Calendar size={17} className="text-brand" />
                  {movie.releaseYear}
                </span>

                {movie.rating !== undefined && (
                  <span className="flex items-center gap-2 text-yellow-400">
                    <Star size={17} fill="currentColor" />
                    {movie.rating.toFixed(1)}
                  </span>
                )}

                {movie.duration && (
                  <span className="flex items-center gap-2">
                    <Clock size={17} className="text-brand" />
                    {movie.duration}
                  </span>
                )}

                {movie.language && (
                  <span className="flex items-center gap-2">
                    <Globe size={17} className="text-brand" />
                    {movie.language}
                  </span>
                )}
              </div>

              <div className="mb-7 flex flex-wrap gap-2">
                {movie.genre.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-brand/30 bg-brand/10 px-4 py-2 text-sm text-purple-300"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {movie.videoUrl && (
                <button
                  type="button"
                  onClick={handlePlay}
                  className="inline-flex items-center gap-3 rounded-xl bg-brand px-7 py-3 font-bold text-white transition hover:bg-brand-dark"
                >
                  <Play size={20} fill="currentColor" />
                  Watch Recap
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <h2 className="mb-5 text-2xl font-bold">
          About This Movie
        </h2>

        <p className="max-w-3xl text-base leading-8 text-gray-400">
          {movie.description}
        </p>

        {movie.country && (
          <p className="mt-5 text-sm text-gray-400">
            Country: {movie.country}
          </p>
        )}
      </section>
    </main>
  );
}

export default MovieDetails;
