import { useEffect, useState } from "react";
import { User } from "@/types";
import { adminService } from "@/services/adminService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { getErrorMessage } from "@/services/api";
import { useDebounce } from "@/hooks/useDebounce";

const AdminUsers = () => {
  const { user: me } = useAuth();
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [pendingDelete, setPendingDelete] = useState<User | null>(null);

  const load = () => {
    setLoading(true);
    adminService.listUsers(debouncedSearch).then((res) => {
      setUsers(res.data.data);
      setLoading(false);
    });
  };

  useEffect(load, [debouncedSearch]);

  const changeRole = async (u: User, role: "user" | "admin") => {
    try {
      await adminService.updateUserRole(u._id, role);
      showToast(`${u.name} is now ${role}.`, "success");
      load();
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    try {
      await adminService.deleteUser(pendingDelete._id);
      showToast("User deleted.", "success");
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
        placeholder="Search users by name or email…"
        className="focus-ring w-full max-w-sm rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink focus:border-gold"
      />

      <div className="overflow-x-auto rounded-ticket border border-line bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-line text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {!loading &&
              users.map((u) => (
                <tr key={u._id}>
                  <td className="p-3 text-ink">{u.name}</td>
                  <td className="p-3 text-muted">{u.email}</td>
                  <td className="p-3">
                    <select
                      value={u.role}
                      disabled={u._id === me?._id}
                      onChange={(e) => changeRole(u, e.target.value as "user" | "admin")}
                      className="focus-ring rounded-lg border border-line bg-elevated px-2 py-1 text-xs disabled:opacity-50"
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      disabled={u._id === me?._id}
                      onClick={() => setPendingDelete(u)}
                      className="focus-ring text-xs text-crimson hover:underline disabled:opacity-40"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {loading && <p className="p-4 text-sm text-muted">Loading users…</p>}
        {!loading && users.length === 0 && <p className="p-4 text-sm text-muted">No users found.</p>}
      </div>

      <ConfirmationModal
        open={Boolean(pendingDelete)}
        title="Delete this user?"
        description={pendingDelete ? `${pendingDelete.name} will lose access and their submissions will remain, but interactions will be removed.` : ""}
        confirmLabel="Delete"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
};

export default AdminUsers;
