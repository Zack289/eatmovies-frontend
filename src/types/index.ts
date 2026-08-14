export type MediaType = "movie" | "series";
export type UserRole = "user" | "admin";
export type InteractionKind = "favorite" | "watched" | "wishlist";

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
}

export interface Media {
  _id: string;
  title: string;
  type: MediaType;
  poster: string;
  description: string;
  genres: string[];
  countries: string[];
  industry?: string;
  releaseYear?: number;
  startYear?: number;
  endYear?: number | null;
  ongoing?: boolean;
  addedBy: { _id: string; name: string; avatar?: string } | string;
  status: "published" | "hidden";
  favoriteCount: number;
  watchedCount: number;
  wishlistCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  pagination?: Pagination;
}

export interface ApiSingleResponse<T> {
  success: boolean;
  data: T;
}

export interface InteractionState {
  favorite: boolean;
  watched: boolean;
  wishlist: boolean;
}

export interface MediaFilters {
  type?: "all" | MediaType;
  genre?: string;
  country?: string;
  industry?: string;
  search?: string;
  sort?: "trending" | "recent" | "az";
  page?: number;
  limit?: number;
}
