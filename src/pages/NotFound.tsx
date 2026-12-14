
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home, Search } from 'lucide-react';

function NotFound() {
  const navigate = useNavigate();

  function handleGoBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 text-white">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-red-500/20 bg-red-500/10">
          <Search size={42} className="text-red-500" />
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
          Free Recup
        </p>

        <h1 className="mt-4 text-8xl font-black tracking-tight">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold">
          Page Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-400">
          Sorry! The page you are looking for does not exist
          or may have been moved.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-6 py-3 font-bold text-white transition hover:bg-red-600"
          >
            <Home size={18} />
            Go Home
          </Link>

          <Link
            to="/movies"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10"
          >
            <Search size={18} />
            Browse Movies
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition hover:bg-white/10"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <p className="mt-12 text-xs text-gray-600">
          © {new Date().getFullYear()} Free Recup
        </p>
      </div>
    </main>
  );
}

export default NotFound;

