import api from "./api";
import { ApiListResponse, ApiSingleResponse, InteractionKind, InteractionState, Media } from "@/types";

export const interactionService = {
  toggle: (mediaId: string, kind: InteractionKind) =>
    api.post<ApiSingleResponse<{ active: boolean }>>(`/interactions/${mediaId}/${kind}`),

  getState: (mediaId: string) =>
    api.get<ApiSingleResponse<InteractionState>>(`/interactions/${mediaId}/state`),

  listMine: (kind: InteractionKind, page = 1, limit = 20) =>
    api.get<ApiListResponse<Media>>(`/interactions/mine/${kind}`, { params: { page, limit } }),
};
