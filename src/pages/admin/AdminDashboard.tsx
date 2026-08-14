import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminService, DashboardStats } from "@/services/adminService";
import { CountUp } from "@/components/CountUp";

const StatCard = ({ label, value }: { label: string; value: number }) => (
  <div className="rounded-ticket border border-line bg-surface p-5 transition-transform duration-300 hover:-translate-y-0.5 hover:border-gold/50">
    <p className="font-mono text-xs uppercase tracking-wide text-muted">{label}</p>
    <p className="mt-1 font-display text-3xl text-ink">
      <CountUp value={value} />
    </p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    adminService.stats().then((res) => setStats(res.data.data));
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-24 rounded-ticket" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Users" value={stats.totalUsers} />
        <StatCard label="Total Movies" value={stats.totalMovies} />
        <StatCard label="Total TV Series" value={stats.totalSeries} />
        <StatCard label="Total Interactions" value={stats.totalInteractions} />
      </div>

      <div>
        <h2 className="font-display text-lg text-ink">Recently Added</h2>
        <div className="mt-3 divide-y divide-line rounded-ticket border border-line bg-surface">
          {stats.recentMedia.map((m) => (
            <Link
              key={m._id}
              to={`/media/${m._id}`}
              className="focus-ring flex items-center gap-3 p-3 hover:bg-elevated"
            >
              <img src={m.poster} alt="" className="h-12 w-9 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-ink">{m.title}</p>
                <p className="text-xs text-muted">
                  {m.type === "movie" ? "Movie" : "Series"} · Added by{" "}
                  {typeof m.addedBy === "object" ? m.addedBy.name : "unknown"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
