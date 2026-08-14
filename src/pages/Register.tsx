import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CinematicBackdrop } from "@/components/CinematicBackdrop";
import { AnimatedText } from "@/components/AnimatedText";
import { AuthForm } from "@/components/AuthForm";
import { useAuth } from "@/contexts/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  return (
    <div className="relative flex min-h-[calc(100vh-1px)] items-center justify-center overflow-hidden px-4 py-16">
      <CinematicBackdrop />

      <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-ticket border border-line bg-surface/90 shadow-marquee backdrop-blur-md md:grid-cols-2">
        <div className="relative hidden flex-col justify-between p-10 md:flex">
          <Link to="/" className="font-display text-2xl text-ink">
            eat<span className="brand-shimmer">Movies</span>
          </Link>
          <div>
            <p className="font-display text-3xl leading-tight text-ink">
              <AnimatedText text="Build your own front row." />
            </p>
            <p className="mt-3 text-sm text-muted">
              Create an account to favorite titles, build a wishlist, and add your own recommendations to the community.
            </p>
          </div>
          <p className="font-mono text-xs text-muted">Free forever. No spoilers, promise.</p>
        </div>

        <div className="relative border-t border-line p-8 sm:p-10 md:border-l md:border-t-0">
          <div className="mb-6 md:hidden">
            <Link to="/" className="font-display text-xl text-ink">
              eat<span className="brand-shimmer">Movies</span>
            </Link>
          </div>
          <h1 className="font-display text-2xl text-ink">Create your account</h1>
          <p className="mt-1 mb-6 text-sm text-muted">Takes about 30 seconds. Popcorn optional.</p>
          <AuthForm mode="register" onModeChange={() => navigate("/login")} onSuccess={() => navigate("/")} />
        </div>
      </div>
    </div>
  );
};

export default Register;
