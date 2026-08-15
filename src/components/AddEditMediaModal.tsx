import { FormEvent, useRef, useState } from "react";
import { Media } from "@/types";
import { GENRES, COUNTRIES, INDUSTRIES } from "@/constants/classification";
import { mediaService } from "@/services/mediaService";
import { getErrorMessage } from "@/services/api";
import { useToast } from "@/contexts/ToastContext";

interface AddEditMediaModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: (media: Media) => void;
  existing?: Media | null;
}

const MultiChip = ({
  options,
  selected,
  onToggle,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) => (
  <div className="flex max-h-32 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-line bg-elevated/60 p-2">
    {options.map((opt) => (
      <button
        type="button"
        key={opt}
        onClick={() => onToggle(opt)}
        className={`focus-ring rounded-full border px-2.5 py-1 text-xs transition ${
          selected.includes(opt)
            ? "border-gold bg-gold text-void"
            : "border-line text-muted hover:text-ink"
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);

export const AddEditMediaModal = ({
  open,
  onClose,
  onSaved,
  existing,
}: AddEditMediaModalProps) => {
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = Boolean(existing);

  const [type, setType] = useState<"movie" | "series">(
    existing?.type || "movie",
  );
  const [title, setTitle] = useState(existing?.title || "");
  const [description, setDescription] = useState(existing?.description || "");
  const [poster, setPoster] = useState(existing?.poster || "");
  const [genres, setGenres] = useState<string[]>(existing?.genres || []);
  const [countries, setCountries] = useState<string[]>(
    existing?.countries || [],
  );
  const [industry, setIndustry] = useState(existing?.industry || "");
  const [releaseYear, setReleaseYear] = useState(
    existing?.releaseYear?.toString() || "",
  );
  const [startYear, setStartYear] = useState(
    existing?.startYear?.toString() || "",
  );
  const [endYear, setEndYear] = useState(existing?.endYear?.toString() || "");
  const [ongoing, setOngoing] = useState(existing?.ongoing || false);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const toggleIn = (
    arr: string[],
    setArr: (v: string[]) => void,
    value: string,
  ) => {
    setArr(
      arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const res = await mediaService.uploadPoster(file);
      setPoster(res.data.data.url);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!poster) {
      setError("Please upload a poster image.");
      return;
    }
    if (genres.length === 0) {
      setError("Select at least one genre.");
      return;
    }
    if (countries.length === 0) {
      setError("Select at least one country.");
      return;
    }
    if (type === "movie" && !releaseYear) {
      setError("Release year is required for movies.");
      return;
    }
    if (type === "series" && !startYear) {
      setError("Starting year is required for TV series.");
      return;
    }
    if (
      type === "series" &&
      !ongoing &&
      endYear &&
      Number(endYear) < Number(startYear)
    ) {
      setError("Ending year cannot be before the starting year.");
      return;
    }

    const payload: Partial<Media> = {
      title: title.trim(),
      description: description.trim(),
      poster,
      genres,
      countries,
      industry: industry || undefined,
      ...(isEdit ? {} : { type }),
      ...(type === "movie"
        ? { releaseYear: releaseYear ? Number(releaseYear) : undefined }
        : {
            startYear: Number(startYear),
            ongoing,
            endYear: ongoing ? null : endYear ? Number(endYear) : null,
          }),
    };

    setSaving(true);
    try {
      const res = isEdit
        ? await mediaService.update(existing!._id, payload)
        : await mediaService.create(payload);
      showToast(isEdit ? "Changes saved." : "Added to eatMovies.", "success");
      onSaved(res.data.data);
      resetForm();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "focus-ring w-full rounded-xl border border-line bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-gold";
  const labelClass =
    "mb-1.5 block text-xs font-mono uppercase tracking-wide text-ink";

  const resetForm = () => {
    setType("movie");
    setTitle("");
    setDescription("");
    setPoster("");
    setGenres([]);
    setCountries([]);
    setIndustry("");
    setReleaseYear("");
    setStartYear("");
    setEndYear("");
    setOngoing(false);
    setError(null);

    if (fileRef.current) {
      fileRef.current.value = "";
    }

    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-black/60 p-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg animate-rise rounded-ticket border border-line bg-surface p-6 shadow-marquee sm:p-8"
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-xl text-ink">
            {isEdit ? "Edit title" : "Add Movie or TV Series"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="focus-ring text-muted hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isEdit && (
            <div>
              <label className={labelClass}>Type</label>
              <div className="flex gap-2">
                {(["movie", "series"] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setType(t)}
                    className={`focus-ring flex-1 rounded-xl border px-3 py-2 text-sm capitalize transition ${
                      type === t
                        ? "border-gold bg-gold text-void"
                        : "border-line text-muted"
                    }`}
                  >
                    {t === "movie" ? "Movie" : "TV Series"}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label htmlFor="title" className={labelClass}>
              Title
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={150}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Poster</label>
            <div className="flex items-center gap-3">
              {poster && (
                <img
                  src={poster}
                  alt=""
                  className="h-20 w-14 rounded-lg object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="focus-ring rounded-xl border border-line px-3.5 py-2.5 text-sm text-ink hover:border-gold disabled:opacity-60"
              >
                {uploading
                  ? "Uploading…"
                  : poster
                    ? "Replace Poster"
                    : "Upload Poster"}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength={10}
              maxLength={2000}
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label className={labelClass}>Genres</label>
            <MultiChip
              options={GENRES}
              selected={genres}
              onToggle={(v) => toggleIn(genres, setGenres, v)}
            />
          </div>

          <div>
            <label className={labelClass}>Country</label>
            <MultiChip
              options={COUNTRIES}
              selected={countries}
              onToggle={(v) => toggleIn(countries, setCountries, v)}
            />
          </div>

          <div>
            <label htmlFor="industry" className={labelClass}>
              Industry / Origin (optional)
            </label>
            <select
              id="industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className={inputClass}
            >
              <option value="">Select industry</option>
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>

          {type === "movie" ? (
            <div>
              <label htmlFor="releaseYear" className={labelClass}>
                Release Year
              </label>
              <input
                id="releaseYear"
                type="number"
                inputMode="numeric"
                placeholder="e.g. 2024"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                min={1888}
                max={new Date().getFullYear() + 5}
                className={inputClass}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="startYear" className={labelClass}>
                  Starting Year
                </label>
                <input
                  id="startYear"
                  type="number"
                  value={startYear}
                  onChange={(e) => setStartYear(e.target.value)}
                  min={1900}
                  max={2100}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="endYear" className={labelClass}>
                  Ending Year
                </label>
                <input
                  id="endYear"
                  type="number"
                  value={endYear}
                  disabled={ongoing}
                  onChange={(e) => setEndYear(e.target.value)}
                  min={1900}
                  max={2100}
                  className={`${inputClass} disabled:opacity-50`}
                />
              </div>
              <label className="col-span-2 flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={ongoing}
                  onChange={(e) => setOngoing(e.target.checked)}
                  className="h-4 w-4 accent-gold"
                />
                Currently ongoing
              </label>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-crimson/40 bg-crimson/10 px-3 py-2 text-sm text-crimson"
            >
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="focus-ring rounded-full border border-line px-4 py-2 text-sm text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="focus-ring rounded-full bg-gold px-5 py-2 text-sm font-semibold text-void hover:bg-gold/90 disabled:opacity-60"
            >
              {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Title"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
