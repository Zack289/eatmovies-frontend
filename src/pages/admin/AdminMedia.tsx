import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Media } from "@/types";
import { adminService } from "@/services/adminService";
import { useToast } from "@/contexts/ToastContext";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { getErrorMessage } from "@/services/api";
import { Badge } from "@/components/Badge";
import { useDebounce } from "@/hooks/useDebounce";

const AdminMedia = () => {
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [items, setItems] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingDelete, setPendingDelete] = useState<Media | null>(null);

  const load = () => {
    setLoading(true);
    adminService.listMedia({ search: debouncedSearch || undefined }).then((res) => {
      setItems(res.data.data);
      setLoading(false);
    });
  };

  useEffect(load, [debouncedSearch]);

  const toggleStatus = async (m: Media) => {
    try {
      const next = m.status === "published" ? "hidden" : "published";
      await adminService.setMediaStatus(m._id, next);
      showToast(`"${m.title}" is now ${next}.`, "success");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await adminService.deleteMedia(pendingDelete._id);
      showToast("Title deleted.", "success");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setPendingDelete(null);
    }
  };

  return (
    <div className="space-y-4">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search titles…"
        className="focus-ring w-full max-w-sm rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink focus:border-gold"
      />

      <div className="overflow-x-auto rounded-ticket border border-line bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {!loading &&
              items.map((m) => (
                <tr key={m._id}>
                  <td className="p-3">
                    <Link to={`/media/${m._id}`} className="focus-ring flex items-center gap-2 text-ink hover:text-gold">
                      <img src={m.poster} alt="" className="h-10 w-7 rounded object-cover" />
                      {m.title}
                    </Link>
                  </td>
                  <td className="p-3">
                    <Badge variant={m.type === "movie" ? "default" : "gold"}>
                      {m.type === "movie" ? "Movie" : "Series"}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <Badge variant={m.status === "published" ? "default" : "crimson"}>{m.status}</Badge>
                  </td>
                  <td className="p-3 text-right space-x-3">
                    <button onClick={() => toggleStatus(m)} className="focus-ring text-xs text-ink hover:text-gold hover:underline">
                      {m.status === "published" ? "Hide" : "Publish"}
                    </button>
                    <button onClick={() => setPendingDelete(m)} className="focus-ring text-xs text-crimson hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {loading && <p className="p-4 text-sm text-muted">Loading titles…</p>}
        {!loading && items.length === 0 && <p className="p-4 text-sm text-muted">No titles found.</p>}
      </div>

      <ConfirmationModal
        open={Boolean(pendingDelete)}
        title="Delete this title?"
        description={pendingDelete ? `"${pendingDelete.title}" will be permanently removed.` : ""}
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
};

export default AdminMedia;
