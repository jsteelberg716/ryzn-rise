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

// Public Exercise Library — a section of the main site: same navbar, same
// theme, a back button home. Desktop gets master–detail; phones get the
// stacked tap-through flow. Everything stays brand green.

const APP_STORE_URL = "https://apps.apple.com/us/app/ryzn/id6761982333";

/* MoveKit clips highlight in red; this maps the highlight to brand green. */
const CLIP_FILTER = "hue-rotate(120deg)";

const Detail = ({ ex }: { ex: LibraryExercise }) => (
  <div className="glass-card rounded-2xl p-5 md:p-6">
    {ex.equipmentName !== ex.name && (
      <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
        {ex.equipmentName}
      </p>
    )}
    <h2 className="mt-1 text-2xl font-bold md:text-3xl">{ex.name}</h2>
    <p className="mt-1 text-muted-foreground">{ex.tagline}</p>

    <div className="mt-4 overflow-hidden rounded-xl border border-white/5">
      {ex.videoUrl ? (
        <video
          key={ex.videoUrl}
          className="aspect-video w-full object-cover"
          style={{ filter: CLIP_FILTER }}
          src={ex.videoUrl}
          poster={ex.posterUrl}
          muted
          autoPlay
          loop
          playsInline
        />
      ) : (
        <div className="relative bg-black/20 px-4 pb-3 pt-5">
          <EquipmentMuscleMap muscles={ex.muscles} />
        </div>
      )}
    </div>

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

    <p className="mt-4 text-sm text-muted-foreground">
      <span className="font-semibold text-foreground">Set up first:</span> {ex.setupNote}
    </p>
    <ol className="mt-3 space-y-2">
      {ex.steps.map((s, i) => (
        <li key={i} className="flex items-start gap-3 text-sm">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
            {i + 1}
          </span>
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>

    <div className="mt-5 border-t border-white/5 pt-4">
      <p className="text-sm text-muted-foreground">
        Track it in RYZN — watch these muscles light up.
      </p>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className="cta-primary mt-3 inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-black"
      >
        Get RYZN on the App Store
      </a>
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
    // On phones the detail sits above the list — bring it into view so the
    // tap visibly does something.
    if (window.innerWidth < 1024) {
      setTimeout(
        () => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        60,
      );
    }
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

        <div className="mt-4 equipment-reveal">
          <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
            Exercise library
          </span>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
            Every movement, explained.
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            {ALL_EXERCISES.length} exercises RYZN can track — how to do them, and exactly what they
            work.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 equipment-reveal">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search exercises or equipment…"
            className="w-full max-w-md rounded-lg border border-primary/20 bg-black/20 px-4 py-2.5 text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 focus:outline-none"
          />
          <div className="-mx-6 overflow-x-auto px-6">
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
                  {g === "all" ? `All (${ALL_EXERCISES.length})` : GROUP_LABELS[g as MuscleGroup]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop: master–detail. Mobile: detail on top, list below. */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
          <div className="order-2 lg:order-1">
            <p className="mb-3 text-sm text-muted-foreground">
              {visible.length} exercise{visible.length === 1 ? "" : "s"}
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {visible.map((ex) => {
                const active = ex.slug === selected?.slug;
                return (
                  <li key={ex.slug}>
                    <button
                      onClick={() => pick(ex.slug)}
                      className={`glass-card w-full rounded-xl px-4 py-3 text-left transition-colors ${
                        active ? "!border-primary/60" : ""
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{ex.name}</span>
                        {ex.videoUrl && (
                          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black">
                            Demo
                          </span>
                        )}
                      </span>
                      {ex.equipmentName !== ex.name && (
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {ex.equipmentName}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
              {visible.length === 0 && (
                <li className="text-sm text-muted-foreground">No matches — try All.</li>
              )}
            </ul>
          </div>

          <div className="order-1 scroll-mt-20 lg:order-2" ref={detailRef}>
            {selected && (
              <div className="lg:sticky lg:top-24" key={selected.slug}>
                <Detail ex={selected} />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ExerciseLibrary;
