import { Link } from "react-router-dom";
import { Media } from "@/types";
import { mediaYearLabel } from "@/utils/media";
import { InteractionButtons } from "./InteractionButtons";
import { Badge } from "./Badge";

interface MediaCardProps {
  media: Media;
  width?: "shelf" | "grid";
}

export const MediaCard = ({ media, width = "shelf" }: MediaCardProps) => {
  const year = mediaYearLabel(media);

  return (
    <Link
      to={`/media/${media._id}`}
      className={`group focus-ring block ${width === "shelf" ? "w-[160px] sm:w-[180px]" : "w-full"}`}
    >
      <div className="ticket-notch relative overflow-hidden rounded-ticket border border-line bg-elevated shadow-marquee transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-glow">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={media.poster}
            alt={`${media.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-2 top-2">
            <Badge variant={media.type === "movie" ? "default" : "gold"}>
              {media.type === "movie" ? "Movie" : "Series"}
            </Badge>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="absolute bottom-2 right-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <InteractionButtons mediaId={media._id} size="sm" />
          </div>
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <p className="truncate font-display text-sm font-medium text-ink">{media.title}</p>
        <p className="font-mono text-xs text-muted">{year}</p>
      </div>
    </Link>
  );
};
