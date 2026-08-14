import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProfileSidebar, ProfileTabs, ProfileTab } from "@/components/ProfileSidebar";
import { MediaGrid } from "@/components/MediaGrid";
import { EmptyState } from "@/components/EmptyState";
import { AddEditMediaModal } from "@/components/AddEditMediaModal";
import { Media } from "@/types";
import { interactionService } from "@/services/interactionService";
import { userService } from "@/services/userService";
import { authService } from "@/services/authService";
import { useToast } from "@/contexts/ToastContext";

const TAB_COPY: Record<ProfileTab, { emptyTitle: string; emptyDescription: string }> = {
  favorites: {
    emptyTitle: "No favorites yet.",
    emptyDescription: "Start exploring movies and series and save your favorites here.",
  },
  watched: {
    emptyTitle: "You haven't marked anything as watched yet.",
    emptyDescription: "Titles you've seen will show up here.",
  },
  wishlist: {
    emptyTitle: "Your wishlist is empty.",
    emptyDescription: "Save titles you want to watch later.",
  },
  mine: {
    emptyTitle: "You haven't added any titles yet.",
    emptyDescription: "Contribute a movie or series for the community to discover.",
  },
};

const Profile = () => {
  const { user, logout, refreshUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState<ProfileTab>("favorites");
  const [items, setItems] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [myTotal, setMyTotal] = useState(0);
  const [showAllMine, setShowAllMine] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const load = async () => {
      if (tab === "mine") {
        const res = await userService.myMedia(1, showAllMine ? 50 : 5);
        setItems(res.data.data);
        setMyTotal(res.data.pagination?.total || res.data.data.length);
      } else {
        const kind = tab === "favorites" ? "favorite" : tab;
        const res = await interactionService.listMine(kind, 1, 40);
        setItems(res.data.data);
      }
      setLoading(false);
    };
    load();
  }, [tab, user, showAllMine]);

  if (!user) return null;

  const handleProfileSave = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await authService.updateProfile({ name });
      await refreshUser();
      showToast("Profile updated.", "success");
      setEditOpen(false);
    } catch {
      showToast("Couldn't update your profile. Please try again.", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_1fr]">
        <ProfileSidebar
          user={user}
          onEdit={() => setEditOpen(true)}
          onLogout={() => {
            logout();
            navigate("/");
          }}
        />

        <div className="space-y-6">
          <ProfileTabs value={tab} onChange={(t) => { setTab(t); setShowAllMine(false); }} />

          {items.length === 0 && !loading ? (
            <EmptyState
              title={TAB_COPY[tab].emptyTitle}
              description={TAB_COPY[tab].emptyDescription}
              icon="🎬"
              action={
                <button
                  onClick={() => navigate(tab === "mine" ? "/" : "/discover")}
                  className="focus-ring rounded-full bg-gold px-4 py-2 text-sm font-semibold text-void hover:bg-gold/90"
                >
                  Explore Movies
                </button>
              }
            />
          ) : (
            <>
              <MediaGrid items={items} loading={loading} />
              {tab === "mine" && !showAllMine && myTotal > 5 && (
                <div className="flex justify-center pt-2">
                  <button
                    onClick={() => setShowAllMine(true)}
                    className="focus-ring rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-gold"
                  >
                    See More
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {editOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setEditOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleProfileSave}
            className="w-full max-w-sm animate-rise rounded-ticket border border-line bg-surface p-6 shadow-marquee"
          >
            <h3 className="font-display text-lg text-ink">Edit Profile</h3>
            <label htmlFor="pname" className="mt-4 mb-1.5 block text-xs font-mono uppercase tracking-wide text-muted">
              Name
            </label>
            <input
              id="pname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              required
              className="focus-ring w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink focus:border-gold"
            />
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setEditOpen(false)} className="focus-ring rounded-full border border-line px-4 py-2 text-sm text-ink">
                Cancel
              </button>
              <button type="submit" disabled={savingProfile} className="focus-ring rounded-full bg-gold px-4 py-2 text-sm font-semibold text-void disabled:opacity-60">
                {savingProfile ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Profile;
