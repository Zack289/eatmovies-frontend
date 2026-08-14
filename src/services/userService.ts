import api from "./api";
import { ApiListResponse, Media } from "@/types";

export const userService = {
  myMedia: (page = 1, limit = 5) =>
    api.get<ApiListResponse<Media>>("/users/me/media", { params: { page, limit } }),
};
