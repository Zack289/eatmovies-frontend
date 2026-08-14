import api from "./api";
import { ApiListResponse, ApiSingleResponse, Media, MediaFilters } from "@/types";

export const mediaService = {
  list: (filters: MediaFilters) =>
    api.get<ApiListResponse<Media>>("/media", { params: filters }),

  getById: (id: string) => api.get<ApiSingleResponse<Media>>(`/media/${id}`),

  searchSuggestions: (q: string) =>
    api.get<ApiListResponse<Media>>("/media/search", { params: { q } }),

  recommendations: (limit = 20) =>
    api.get<ApiListResponse<Media>>("/media/recommendations", { params: { limit } }),

  create: (payload: Partial<Media>) => api.post<ApiSingleResponse<Media>>("/media", payload),

  update: (id: string, payload: Partial<Media>) =>
    api.put<ApiSingleResponse<Media>>(`/media/${id}`, payload),

  remove: (id: string) => api.delete(`/media/${id}`),

  uploadPoster: (file: File) => {
    const form = new FormData();
    form.append("image", file);
    return api.post<ApiSingleResponse<{ url: string; publicId: string }>>(
      "/uploads/poster",
      form,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
  },
};
