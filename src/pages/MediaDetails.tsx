import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Media } from "@/types";
import { mediaService } from "@/services/mediaService";
import { getErrorMessage } from "@/services/api";
import { mediaYearLabel } from "@/utils/media";
import { Badge } from "@/components/Badge";
import { InteractionButtons } from "@/components/InteractionButtons";
import { EmptyState } from "@/components/EmptyState";
import { AddEditMediaModal } from "@/components/AddEditMediaModal";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { Button } from "@/components/Button";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";

const MediaDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [media, setMedia] = useState<Media | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    mediaService
      .getById(id)
      .then((res) => {
        setMedia(res.data.data);
        document.title = `${res.data.data.title} — eatMovies`;
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="skeleton mx-auto h-96 w-64 rounded-ticket" />
      </div>
    );
  }

  if (error || !media) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState title="We couldn't find that title" description={error || "It may have been removed."} icon="🎞️" />
      </div>
    );
  }

  const addedByName = typeof media.addedBy === "object" ? media.addedBy.name : "a member";
  const isOwner = user && typeof media.addedBy === "object" && media.addedBy._id === user._id;
  const canEdit = isOwner || user?.role === "admin";

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await mediaService.remove(media._id);
      showToast("Removed from eatMovies.", "success");
      navigate("/");
    } catch (err) {
      showToast(getErrorMessage(err), "error");
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6">
      <div className="flex flex-col gap-8 sm:flex-row">
        <div className="mx-auto w-56 shrink-0 sm:mx-0">
          <img src={media.poster} alt={`${media.title} poster`} className="w-full rounded-ticket border border-line object-cover shadow-marquee" />
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={media.type === "movie" ? "default" : "gold"}>
              {media.type === "movie" ? "Movie" : "TV Series"}
            </Badge>
            {media.industry && <Badge>{media.industry}</Badge>}
          </div>
          <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">{media.title}</h1>
          <p className="mt-1 font-mono text-sm text-muted">{mediaYearLabel(media)}</p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {media.genres.map((g) => (
              <Badge key={g}>{g}</Badge>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">{media.countries.join(", ")}</p>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/90">{media.description}</p>

          <p className="mt-4 text-xs text-muted">Added by {addedByName}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <InteractionButtons mediaId={media._id} />
            {canEdit && (
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setEditOpen(true)}>
                  Edit
                </Button>
                <Button variant="danger" onClick={() => setDeleteOpen(true)}>
                  Delete
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AddEditMediaModal
        open={editOpen}
        existing={media}
        onClose={() => setEditOpen(false)}
        onSaved={(m) => setMedia(m)}
      />

      <ConfirmationModal
        open={deleteOpen}
        title="Delete this title?"
        description={`"${media.title}" will be permanently removed from eatMovies.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  );
};

export default MediaDetails;
