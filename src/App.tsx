
import { useState } from 'react';

function App() {
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen bg-background text-white">
      <header className="border-b border-white/10 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <h1 className="text-2xl font-bold text-brand">
            Free Recup
          </h1>

          <span className="text-sm text-gray-400">
            Movie Recap
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12">
        <section className="py-12 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-6xl">
            Discover Movie Stories
          </h2>

          <p className="mb-8 text-gray-400">
            Watch and explore amazing movie recaps for free.
          </p>

          <div className="mx-auto flex max-w-xl gap-2">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search movies..."
              className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 outline-none focus:border-brand"
            />

            <button
              type="button"
              className="rounded-xl bg-brand px-6 py-3 font-semibold"
            >
              Search
            </button>
          </div>
        </section>

        <section className="py-10">
          <h3 className="mb-5 text-2xl font-bold">
            Welcome to Free Recup
          </h3>

          <p className="text-gray-400">
            Your movie recap website is being built.
            More movies and features will be added soon.
          </p>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-gray-500">
        © 2026 Free Recup. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
