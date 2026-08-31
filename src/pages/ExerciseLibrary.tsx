import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import RyznWordLogo from "@/components/RyznWordLogo";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import {
  ALL_EXERCISES,
  GROUP_LABELS,
  MUSCLE_LABELS,
  exerciseGroups,
  type LibraryExercise,
  type MuscleGroup,
} from "@/data/equipment";

// Public Exercise Library — browse every movement RYZN knows, see how it
// works, and preview it in your color. Desktop gets master–detail; phones
// get the stacked tap-through flow.

const APP_STORE_URL = "https://apps.apple.com/us/app/ryzn/id6761982333";

/* MoveKit clips highlight in red; one hue-rotate turns that highlight into
   the user's chosen color (grays are untouched). Same accents the app offers. */
const ACCENTS: { name: string; hex: string; rotate: number }[] = [
  { name: "Green", hex: "#22C55E", rotate: 120 },
  { name: "Teal", hex: "#4ECDC4", rotate: 175 },
  { name: "Blue", hex: "#45B7D1", rotate: 190 },
  { name: "Purple", hex: "#A855F7", rotate: 270 },
  { name: "Pink", hex: "#EC4899", rotate: 330 },
  { name: "Red", hex: "#FF6B6B", rotate: 0 },
  { name: "Yellow", hex: "#EAB308", rotate: 45 },
];

const ACCENT_KEY = "ryzn-library-accent";

const Detail = ({ ex, accent, rotate }: { ex: LibraryExercise; accent: string; rotate: number }) => (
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
          style={{ filter: `hue-rotate(${rotate}deg)` }}
          src={ex.videoUrl}
          poster={ex.posterUrl}
          muted
          autoPlay
          loop
          playsInline
        />
      ) : (
        <div className="relative bg-black/20 px-4 pb-3 pt-5">
          <EquipmentMuscleMap muscles={ex.muscles} accent={accent} />
        </div>
      )}
    </div>

    <div className="mt-4 flex flex-wrap gap-1.5">
      {ex.muscles.map(({ muscle, role }) => (
        <span
          key={muscle}
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={
            role === "primary"
              ? { backgroundColor: accent, color: "#000" }
              : { border: `1px solid ${accent}40`, color: "hsl(var(--muted-foreground))" }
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
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            style={{ backgroundColor: `${accent}26`, color: accent }}
          >
            {i + 1}
          </span>
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>

    <div className="mt-5 border-t border-white/5 pt-4">
      <p className="text-sm text-muted-foreground">
        Track it in RYZN — watch these muscles light up in your color.
      </p>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className="cta-primary mt-3 inline-block rounded-lg px-5 py-2.5 text-sm font-semibold text-black"
        style={{ backgroundColor: accent }}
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
  const [accentIdx, setAccentIdx] = useState(() => {
    try {
      const stored = Number(localStorage.getItem(ACCENT_KEY));
      return Number.isInteger(stored) && stored >= 0 && stored < ACCENTS.length ? stored : 0;
    } catch {
      return 0;
    }
  });
  const accent = ACCENTS[accentIdx];

  useEffect(() => {
    document.title = "Exercise Library | RYZN";
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(ACCENT_KEY, String(accentIdx));
    } catch {
      /* fine */
    }
  }, [accentIdx]);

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

  const pick = (slug: string) =>
    setSearch(
      (prev) => {
        prev.set("x", slug);
        return prev;
      },
      { replace: true },
    );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={28} />
        </Link>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-primary/25 px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
        >
          Get the app
        </a>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <div className="equipment-reveal">
          <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
            Exercise library
          </span>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
            Every movement, explained.
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            {ALL_EXERCISES.length} exercises RYZN can track — how to do them, and exactly what they
            work. Pick your color, it follows you into the app.
          </p>
        </div>

        {/* Color picker */}
        <div className="mt-6 flex items-center gap-2.5 equipment-reveal">
          {ACCENTS.map((a, i) => (
            <button
              key={a.name}
              aria-label={a.name}
              title={a.name}
              onClick={() => setAccentIdx(i)}
              className="h-8 w-8 rounded-full transition-transform hover:scale-110"
              style={{
                backgroundColor: a.hex,
                boxShadow: i === accentIdx ? `0 0 0 3px hsl(var(--background)), 0 0 0 5px ${a.hex}` : "none",
              }}
            />
          ))}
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
                        active ? "border-primary/60" : ""
                      }`}
                      style={active ? { borderColor: `${accent.hex}99` } : undefined}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{ex.name}</span>
                        {ex.videoUrl && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black"
                            style={{ backgroundColor: accent.hex }}
                          >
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

          <div className="order-1 lg:order-2">
            {selected && (
              <div className="lg:sticky lg:top-6" key={selected.slug}>
                <Detail ex={selected} accent={accent.hex} rotate={accent.rotate} />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ExerciseLibrary;
