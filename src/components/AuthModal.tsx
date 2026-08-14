import { useAuth } from "@/contexts/AuthContext";
import { AuthForm } from "./AuthForm";
import { CinematicBackdrop } from "./CinematicBackdrop";

export const AuthModal = () => {
  const { authModalOpen, closeAuthModal, authModalMode, openAuthModal } = useAuth();

  if (!authModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={closeAuthModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm animate-rise overflow-hidden rounded-ticket border border-line bg-surface shadow-marquee"
      >
        <div className="relative h-24 overflow-hidden">
          <CinematicBackdrop />
          <button
            onClick={closeAuthModal}
            aria-label="Close"
            className="focus-ring absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60"
          >
            ✕
          </button>
          <p className="absolute bottom-3 left-5 z-10 font-display text-lg text-white">
            {authModalMode === "login" ? "Welcome back" : "Join eatMovies"}
          </p>
        </div>
        <div className="p-6">
          <AuthForm mode={authModalMode} onModeChange={openAuthModal} onSuccess={closeAuthModal} compact />
        </div>
      </div>
    </div>
  );
};
