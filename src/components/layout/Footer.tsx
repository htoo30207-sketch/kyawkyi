import { Film, Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand">
              <Film size={20} className="text-white" />
            </div>

            <span className="text-lg font-bold text-white">
              Free <span className="text-brand">Recup</span>
            </span>
          </a>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="/" className="transition hover:text-white">
              Home
            </a>

            <a href="/movies" className="transition hover:text-white">
              Movies
            </a>

            <a href="/favorites" className="transition hover:text-white">
              Favorites
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="flex flex-wrap items-center justify-center gap-1 text-sm text-gray-500">
            © {new Date().getFullYear()} Free Recup. Made with
            <Heart
              size={14}
              className="mx-1 fill-red-500 text-red-500"
            />
            for movie lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
