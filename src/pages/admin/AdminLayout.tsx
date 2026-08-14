import { NavLink, Outlet } from "react-router-dom";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `focus-ring block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-gold text-void" : "text-muted hover:bg-elevated hover:text-ink"
  }`;

const AdminLayout = () => (
  <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6">
    <p className="font-mono text-xs uppercase tracking-widest text-gold">Admin</p>
    <h1 className="mt-1 font-display text-3xl text-ink">Dashboard</h1>

    <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-[200px_1fr]">
      <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
        <NavLink to="/admin" end className={linkClass}>Overview</NavLink>
        <NavLink to="/admin/users" className={linkClass}>Users</NavLink>
        <NavLink to="/admin/media" className={linkClass}>Media</NavLink>
      </nav>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  </div>
);

export default AdminLayout;
