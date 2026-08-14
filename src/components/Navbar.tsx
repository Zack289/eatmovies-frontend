import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useAddMedia } from "@/contexts/AddMediaContext";
import { SearchBar } from "./SearchBar";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "./Button";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `focus-ring text-sm font-medium transition ${isActive ? "text-gold" : "text-muted hover:text-ink"}`;

export const Navbar = () => {
  const { user, logout, openAuthModal } = useAuth();
  const { setAddOpen } = useAddMedia();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const openAdd = () => {
    if (!user) {
      openAuthModal("login");
      return;
    }
    setAddOpen(true);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <button
          className="focus-ring text-ink md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <Link to="/" className="shrink-0 font-display text-xl text-ink transition-transform hover:scale-[1.02]">
          eat<span className="brand-shimmer">Movies</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/movies" className={navLinkClass}>Movies</NavLink>
          <NavLink to="/series" className={navLinkClass}>TV Series</NavLink>
          <NavLink to="/discover" className={navLinkClass}>Discover</NavLink>
        </nav>

        <div className="hidden flex-1 md:block md:max-w-sm md:ml-auto">
          <SearchBar />
        </div>

        <button
          className="focus-ring ml-auto text-ink md:hidden"
          aria-label="Search"
          onClick={() => setMobileSearchOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button variant="secondary" onClick={openAdd} className="border-gold text-gold hover:bg-gold hover:text-void">
            + Add Movie/Series
          </Button>
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-elevated text-sm font-semibold text-ink border border-line hover:border-gold transition"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
              {profileOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-30"
                    onClick={() => setProfileOpen(false)}
                  />
                  <div className="absolute right-0 top-full z-40 mt-2 w-44 rounded-ticket border border-line bg-surface p-1.5 shadow-marquee">
                    <Link 
                      to="/profile" 
                      onClick={() => setProfileOpen(false)}
                      className="focus-ring block rounded-lg px-3 py-2 text-sm text-ink hover:bg-elevated"
                    >
                      Profile
                    </Link>
                    {user.role === "admin" && (
                      <Link 
                        to="/admin" 
                        onClick={() => setProfileOpen(false)}
                        className="focus-ring block rounded-lg px-3 py-2 text-sm text-ink hover:bg-elevated"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate("/");
                      }}
                      className="focus-ring block w-full rounded-lg px-3 py-2 text-left text-sm text-crimson hover:bg-elevated"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => openAuthModal("login")} className="px-3 py-1.5">
                Login
              </Button>
              <Button onClick={() => openAuthModal("register")} className="px-3.5 py-1.5">
                Register
              </Button>
            </div>
          )}
        </div>

        <Link to="/profile" className="focus-ring ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-elevated text-sm font-semibold text-ink border border-line md:hidden" aria-label="Profile">
          {user ? user.name.charAt(0).toUpperCase() : "?"}
        </Link>
      </div>

      {mobileSearchOpen && (
        <>
          <div className="fixed inset-0 z-30 md:hidden" onClick={() => setMobileSearchOpen(false)} />
          <div className="relative z-40 border-t border-line bg-void px-4 py-3 md:hidden">
            <SearchBar />
          </div>
        </>
      )}

      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-30 md:hidden" onClick={() => setMobileOpen(false)} />
          <nav className="relative z-40 flex flex-col gap-1 border-t border-line bg-void px-4 py-3 md:hidden">
            <NavLink to="/" end onClick={() => setMobileOpen(false)} className={navLinkClass}>Home</NavLink>
            <NavLink to="/movies" onClick={() => setMobileOpen(false)} className={navLinkClass}>Movies</NavLink>
            <NavLink to="/series" onClick={() => setMobileOpen(false)} className={navLinkClass}>TV Series</NavLink>
            <NavLink to="/discover" onClick={() => setMobileOpen(false)} className={navLinkClass}>Discover</NavLink>
            <button
              onClick={() => {
                setMobileOpen(false);
                openAdd();
              }}
              className="focus-ring py-2 text-left text-sm font-medium text-gold"
            >
              + Add Movie/Series
            </button>
            <div className="flex items-center justify-between pt-2">
              <ThemeToggle />
              {!user && (
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal("login");
                    }}
                    className="focus-ring text-sm text-ink"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal("register");
                    }}
                    className="focus-ring text-sm font-semibold text-gold"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </nav>
        </>
      )}

    </header>
  );
};
