import { User } from "@/types";

interface ProfileSidebarProps {
  user: User;
  onEdit: () => void;
  onLogout: () => void;
}

export const ProfileSidebar = ({ user, onEdit, onLogout }: ProfileSidebarProps) => (
  <div className="rounded-ticket border border-line bg-surface p-6 text-center">
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold text-2xl font-semibold text-void">
      {user.avatar ? (
        <img src={user.avatar} alt={user.name} className="h-full w-full rounded-full object-cover" />
      ) : (
        user.name.charAt(0).toUpperCase()
      )}
    </div>
    <p className="mt-3 font-display text-lg text-ink">{user.name}</p>
    <p className="text-sm text-muted">{user.email}</p>
    <div className="mt-5 flex flex-col gap-2">
      <button onClick={onEdit} className="focus-ring rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-gold">
        Edit Profile
      </button>
      <button onClick={onLogout} className="focus-ring rounded-full border border-crimson/40 px-4 py-2 text-sm text-crimson hover:bg-crimson/10">
        Logout
      </button>
    </div>
  </div>
);

export type ProfileTab = "favorites" | "watched" | "wishlist" | "mine";

const TABS: { value: ProfileTab; label: string }[] = [
  { value: "favorites", label: "Favorites" },
  { value: "watched", label: "Watched" },
  { value: "wishlist", label: "Wishlist" },
  { value: "mine", label: "My Movies & Series" },
];

export const ProfileTabs = ({ value, onChange }: { value: ProfileTab; onChange: (v: ProfileTab) => void }) => (
  <div role="tablist" className="flex flex-wrap gap-2 border-b border-line pb-3">
    {TABS.map((t) => (
      <button
        key={t.value}
        role="tab"
        aria-selected={value === t.value}
        onClick={() => onChange(t.value)}
        className={`focus-ring rounded-full px-4 py-1.5 text-sm font-medium transition ${
          value === t.value ? "bg-gold text-void" : "border border-line text-muted hover:text-ink"
        }`}
      >
        {t.label}
      </button>
    ))}
  </div>
);
