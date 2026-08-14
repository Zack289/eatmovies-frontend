import { Media } from "@/types";

/** Human-readable year/range label used on cards and details pages. */
export const mediaYearLabel = (media: Pick<Media, "type" | "releaseYear" | "startYear" | "endYear" | "ongoing">): string => {
  if (media.type === "movie") {
    return media.releaseYear ? media.releaseYear.toString() : "";
  }
  if (!media.startYear) return "";
  if (media.ongoing) return `${media.startYear} — Present`;
  if (media.endYear) return `${media.startYear} — ${media.endYear}`;
  return `${media.startYear} — Ongoing`;
};

export const truncate = (text: string, max = 140): string =>
  text.length > max ? `${text.slice(0, max).trim()}…` : text;
