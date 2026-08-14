import api from "./api";
import { ApiListResponse, ApiSingleResponse, Media, User } from "@/types";

export interface DashboardStats {
  totalUsers: number;
  totalMovies: number;
  totalSeries: number;
  totalInteractions: number;
  recentMedia: Media[];
}

export const adminService = {
  stats: () => api.get<ApiSingleResponse<DashboardStats>>("/admin/stats"),

  listUsers: (search: string, page = 1, limit = 20) =>
    api.get<ApiListResponse<User>>("/admin/users", { params: { search, page, limit } }),

  updateUserRole: (id: string, role: "user" | "admin") =>
    api.put<ApiSingleResponse<User>>(`/admin/users/${id}/role`, { role }),

  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),

  listMedia: (params: Record<string, string | number | undefined>) =>
    api.get<ApiListResponse<Media>>("/admin/media", { params }),

  setMediaStatus: (id: string, status: "published" | "hidden") =>
    api.put<ApiSingleResponse<Media>>(`/admin/media/${id}/status`, { status }),

  deleteMedia: (id: string) => api.delete(`/admin/media/${id}`),
};
