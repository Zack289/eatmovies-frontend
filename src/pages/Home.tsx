import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchBar } from "@/components/SearchBar";
import { CategoryTabs } from "@/components/CategoryTabs";
import { FilterBar } from "@/components/FilterBar";
import { MediaShelf } from "@/components/MediaGrid";
import { AnimatedText } from "@/components/AnimatedText";
import { Media } from "@/types";
import { mediaService } from "@/services/mediaService";
import { useAuth } from "@/contexts/AuthContext";

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [type, setType] = useState<"all" | "movie" | "series">("all");
  const [genre, setGenre] = useState("");
  const [country, setCountry] = useState("");
  const [industry, setIndustry] = useState("");

  const [trending, setTrending] = useState<Media[]>([]);
  const [recent, setRecent] = useState<Media[]>([]);
  const [recommended, setRecommended] = useState<Media[]>([]);
  const [movies, setMovies] = useState<Media[]>([]);
  const [series, setSeries] = useState<Media[]>([]);
  const [anime, setAnime] = useState<Media[]>([]);
  const [community, setCommunity] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);

  const hasFilters = type !== "all" || genre || country || industry;

  useEffect(() => {
    if (hasFilters) {
      const params = new URLSearchParams();
      if (type !== "all") params.set("type", type);
      if (genre) params.set("genre", genre);
      if (country) params.set("country", country);
      if (industry) params.set("industry", industry);
      navigate(`/discover?${params.toString()}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, genre, country, industry]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([
      mediaService.list({ sort: "trending", limit: 12 }),
      mediaService.list({ sort: "recent", limit: 12 }),
      mediaService.recommendations(12),
      mediaService.list({ type: "movie", limit: 12 }),
      mediaService.list({ type: "series", limit: 12 }),
      mediaService.list({ genre: "Anime", limit: 12 }),
      mediaService.list({ sort: "recent", limit: 12 }),
    ]).then(([t, r, rec, m, s, a, c]) => {
      if (cancelled) return;
      setTrending(t.data.data);
      setRecent(r.data.data);
      setRecommended(rec.data.data);
      setMovies(m.data.data);
      setSeries(s.data.data);
      setAnime(a.data.data);
      setCommunity([...c.data.data].reverse());
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [user]);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 pb-16 pt-10 sm:px-6">
      {/* Hero */}
      <section className="rounded-ticket border border-line bg-gradient-to-br from-surface to-elevated p-6 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-gold animate-float">Now Showing</p>
        <h1 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
          <AnimatedText text="Find your next favorite watch." />
        </h1>
        <p className="mt-2 max-w-lg text-sm text-muted">
          Discover movies and series across every genre, country, and industry — curated by a community that actually watches them.
        </p>
        <div className="mt-6 max-w-xl">
          <SearchBar variant="hero" />
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CategoryTabs value={type} onChange={setType} />
          <FilterBar
            genre={genre}
            country={country}
            industry={industry}
            onGenreChange={setGenre}
            onCountryChange={setCountry}
            onIndustryChange={setIndustry}
          />
        </div>
      </section>

      <MediaShelf title="Trending" items={trending} loading={loading} />
      <MediaShelf title="Recently Added" items={recent} loading={loading} />
      <MediaShelf title={user ? "Recommended For You" : "Popular Picks"} items={recommended} loading={loading} />
      <MediaShelf title="Movies" items={movies} loading={loading} />
      <MediaShelf title="TV Series" items={series} loading={loading} />
      <MediaShelf title="Anime" items={anime} loading={loading} />
      <MediaShelf title="Community Recommendations" items={community} loading={loading} />
    </div>
  );
};

export default Home;
