import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="border-t border-line bg-surface/40">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <p className="font-display text-xl text-ink">
            eat<span className="brand-shimmer">Movies</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Discover, save, and share the movies and series worth your time.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Browse</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link to="/movies" className="focus-ring text-ink hover:text-gold">Movies</Link>
            <Link to="/series" className="focus-ring text-ink hover:text-gold">TV Series</Link>
            <Link to="/discover" className="focus-ring text-ink hover:text-gold">Discover</Link>
          </div>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Company</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href="#" className="focus-ring text-ink hover:text-gold">About</a>
            <a href="#" className="focus-ring text-ink hover:text-gold">Contact</a>
          </div>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-muted">Legal</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a href="#" className="focus-ring text-ink hover:text-gold">Privacy</a>
            <a href="#" className="focus-ring text-ink hover:text-gold">Terms</a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-line pt-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} eatMovies. All rights reserved.
        <br className="sm:hidden" />
        <span className="sm:ml-1">
          Poster data and images provided by{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring underline decoration-dotted hover:text-gold"
          >
            TMDB
          </a>
          . This product uses the TMDB API but is not endorsed or certified by TMDB.
        </span>
      </div>
    </div>
  </footer>
);
