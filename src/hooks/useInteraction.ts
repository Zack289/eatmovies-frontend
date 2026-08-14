import { useEffect, useState, useCallback } from "react";
import { interactionService } from "@/services/interactionService";
import { InteractionKind, InteractionState } from "@/types";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { getErrorMessage } from "@/services/api";

const EMPTY_STATE: InteractionState = { favorite: false, watched: false, wishlist: false };

export const useInteraction = (mediaId: string) => {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();
  const [state, setState] = useState<InteractionState>(EMPTY_STATE);
  const [pending, setPending] = useState<InteractionKind | null>(null);

  useEffect(() => {
    if (!user) {
      setState(EMPTY_STATE);
      return;
    }
    let cancelled = false;
    interactionService
      .getState(mediaId)
      .then((res) => {
        if (!cancelled) setState(res.data.data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mediaId, user]);

  const toggle = useCallback(
    async (kind: InteractionKind) => {
      if (!user) {
        openAuthModal("login");
        return;
      }
      setPending(kind);
      const previous = state[kind];
      setState((s) => ({ ...s, [kind]: !previous })); // optimistic
      try {
        const res = await interactionService.toggle(mediaId, kind);
        setState((s) => ({ ...s, [kind]: res.data.data.active }));
      } catch (err) {
        setState((s) => ({ ...s, [kind]: previous })); // revert
        showToast(getErrorMessage(err), "error");
      } finally {
        setPending(null);
      }
    },
    [mediaId, user, state, openAuthModal, showToast]
  );

  return { state, toggle, pending };
};
