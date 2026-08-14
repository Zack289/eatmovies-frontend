import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="mx-auto flex max-w-lg flex-col items-center gap-3 px-4 py-24 text-center">
    <p className="font-display text-6xl text-gold">404</p>
    <h1 className="font-display text-2xl text-ink">This reel is missing</h1>
    <p className="text-sm text-muted">The page you're looking for doesn't exist or was moved.</p>
    <Link to="/" className="focus-ring mt-2 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-void hover:bg-gold/90">
      Back to eatMovies
    </Link>
  </div>
);

export default NotFound;
