import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import {
  ALL_EXERCISES,
  GROUP_LABELS,
  MUSCLE_LABELS,
  exerciseGroups,
  type LibraryExercise,
  type MuscleGroup,
} from "@/data/equipment";

// Public Exercise Library — the desktop browsing section of the site.
// Selected exercise: guide text on the left, animation on the right.
// Below it, a compact chip cloud picker that stays usable at hundreds of
// exercises (search + muscle-group filters narrow it). No app CTA here —
// that lives on the tag-tap pages.

const CLIP_FILTER = "hue-rotate(120deg)";

const Detail = ({ ex }: { ex: LibraryExercise }) => (
  <div className="glass-card rounded-2xl p-5 md:p-8">
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      {/* Left: title + the explanation */}
      <div>
        {ex.equipmentName !== ex.name && (
          <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            {ex.equipmentName}
          </p>
        )}
        <h2 className="mt-1 text-3xl font-bold md:text-4xl">{ex.name}</h2>
        <p className="mt-2 text-muted-foreground">{ex.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {ex.muscles.map(({ muscle, role }) => (
            <span
              key={muscle}
              className={
                role === "primary"
                  ? "rounded-full bg-primary px-3 py-1 text-xs font-semibold text-black"
                  : "rounded-full border border-primary/25 px-3 py-1 text-xs font-medium text-muted-foreground"
              }
            >
              {MUSCLE_LABELS[muscle] ?? muscle}
            </span>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Set up first:</span> {ex.setupNote}
        </p>
        <ol className="mt-3 space-y-2.5">
          {ex.steps.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-sm">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {i + 1}
              </span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
          Quick form cues
        </p>
        <ul className="mt-2 space-y-2">
          {ex.mistakes.map((m, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90">
              <svg className="mt-0.5 shrink-0" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M20 6L9 17l-5-5"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {m}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: the animation (muscle map until its clip exists) */}
      <div className="order-first lg:order-none lg:self-start">
        {ex.videoUrl ? (
          <div className="overflow-hidden rounded-xl border border-white/5">
            <video
              key={ex.videoUrl}
              className="aspect-video w-full object-cover lg:aspect-auto"
              style={{ filter: CLIP_FILTER }}
              src={ex.videoUrl}
              poster={ex.posterUrl}
              muted
              autoPlay
              loop
              playsInline
            />
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl border border-white/5 bg-black/20 px-4 pb-3 pt-5">
            <EquipmentMuscleMap muscles={ex.muscles} />
          </div>
        )}
      </div>
    </div>
  </div>
);

const ExerciseLibrary = () => {
  const [search, setSearch] = useSearchParams();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<MuscleGroup | "all">("all");

  useEffect(() => {
    document.title = "Exercise Library | RYZN";
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_EXERCISES.filter(
      (ex) =>
        (group === "all" || exerciseGroups(ex).includes(group)) &&
        (!q || ex.name.toLowerCase().includes(q) || ex.equipmentName.toLowerCase().includes(q)),
    );
  }, [query, group]);

  const selectedSlug = search.get("x");
  const selected =
    ALL_EXERCISES.find((ex) => ex.slug === selectedSlug) ?? visible[0] ?? ALL_EXERCISES[0];

  const detailRef = useRef<HTMLDivElement>(null);

  const pick = (slug: string) => {
    setSearch(
      (prev) => {
        prev.set("x", slug);
        return prev;
      },
      { replace: true },
    );
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-24">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft size={16} />
          Back to RYZN
        </Link>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 equipment-reveal">
          <div>
            <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              Exercise library
            </span>
            <h1 className="mt-2 text-3xl font-bold leading-tight md:text-4xl">
              Every movement RYZN tracks.
            </h1>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ALL_EXERCISES.length} exercises…`}
            className="w-full max-w-xs rounded-lg border border-primary/20 bg-black/20 px-4 py-2.5 text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 focus:outline-none"
          />
        </div>

        <div className="-mx-6 mt-4 overflow-x-auto px-6 equipment-reveal">
          <div className="flex w-max gap-2">
            {(["all", ...Object.keys(GROUP_LABELS)] as (MuscleGroup | "all")[]).map((g) => (
              <button
                key={g}
                onClick={() => setGroup(g)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  group === g
                    ? "bg-primary text-black"
                    : "border border-primary/25 text-muted-foreground"
                }`}
              >
                {g === "all" ? "All" : GROUP_LABELS[g as MuscleGroup]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected exercise: text left, animation right */}
        <div className="mt-6 scroll-mt-20" ref={detailRef}>
          {selected && (
            <div key={selected.slug} className="equipment-reveal">
              <Detail ex={selected} />
            </div>
          )}
        </div>

        {/* Compact picker — scales to hundreds of exercises */}
        <p className="mt-8 text-sm text-muted-foreground equipment-reveal">
          {visible.length === 0
            ? "No matches — try All."
            : `${visible.length} exercise${visible.length === 1 ? "" : "s"}`}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 equipment-reveal">
          {visible.map((ex) => {
            const active = ex.slug === selected?.slug;
            return (
              <button
                key={ex.slug}
                onClick={() => pick(ex.slug)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary font-semibold text-black"
                    : "glass-card text-foreground/90"
                }`}
              >
                {ex.name}
                {ex.videoUrl && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${active ? "bg-black" : "bg-primary"}`}
                    title="Has demo"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default ExerciseLibrary;
