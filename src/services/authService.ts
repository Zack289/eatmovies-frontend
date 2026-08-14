import api from "./api";
import { ApiSingleResponse, User } from "@/types";

export interface AuthPayload {
  user: User;
  token: string;
}

export const authService = {
  register: (name: string, email: string, password: string) =>
    api.post<ApiSingleResponse<AuthPayload>>("/auth/register", { name, email, password }),

  login: (email: string, password: string) =>
    api.post<ApiSingleResponse<AuthPayload>>("/auth/login", { email, password }),

  me: () => api.get<ApiSingleResponse<{ user: User }>>("/auth/me"),

  updateProfile: (payload: { name?: string; avatar?: string }) =>
    api.put<ApiSingleResponse<{ user: User }>>("/auth/me", payload),
};
