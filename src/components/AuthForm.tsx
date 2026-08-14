import { FormEvent, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { Button } from "./Button";

interface AuthFormProps {
  mode: "login" | "register";
  onModeChange: (mode: "login" | "register") => void;
  onSuccess?: () => void;
  compact?: boolean;
}

export const AuthForm = ({ mode, onModeChange, onSuccess, compact }: AuthFormProps) => {
  const { login, register } = useAuth();
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
        showToast("Welcome back.", "success");
      } else {
        await register(name, email, password);
        showToast("Account created. Enjoy the show.", "success");
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "focus-ring w-full rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-ink placeholder:text-muted transition focus:border-gold";

  const labelClass = "mb-1.5 block text-xs font-mono uppercase tracking-wide text-ink";

  return (
    <div className={compact ? "" : "w-full"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div>
            <label htmlFor="name" className={labelClass}>
              Name
            </label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              placeholder="Your name"
              className={inputClass}
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            placeholder="••••••••"
            className={inputClass}
          />
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-crimson/40 bg-crimson/10 px-3 py-2 text-sm text-crimson">
            {error}
          </p>
        )}

        <Button type="submit" loading={loading} className="w-full">
          {mode === "login" ? "Enter eatMovies" : "Create account"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        {mode === "login" ? "New to eatMovies?" : "Already have an account?"}{" "}
        <button
          onClick={() => onModeChange(mode === "login" ? "register" : "login")}
          className="focus-ring font-medium text-gold hover:underline"
        >
          {mode === "login" ? "Create an account" : "Sign in"}
        </button>
      </p>
    </div>
  );
};
