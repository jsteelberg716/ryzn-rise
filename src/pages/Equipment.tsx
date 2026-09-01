import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import RyznWordLogo from "@/components/RyznWordLogo";
import AppStoreBadge from "@/components/AppStoreBadge";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import {
  CATEGORY_LABELS,
  GROUP_LABELS,
  MUSCLE_LABELS,
  exerciseGroups,
  getEquipment,
  prettyGymName,
  type ExerciseContent,
  type MuscleGroup,
} from "@/data/equipment";

// Public equipment demo page — the landing spot for a physical tag tap.
// Perf budget is gym cellular: no framer-motion, no shadcn, CSS-only reveals.
// Stations (dumbbells, barbell, cables, mat) carry an exercise library the
// visitor picks from; single machines render their one guide directly.

const APP_STORE_URL = "https://apps.apple.com/us/app/ryzn/id6761982333";

/* Retheme for MoveKit demo clips (gray figure / white bg / red highlight).
   "Green swap" — red→green, light bg kept — per Jack while the dark
   variants get dialed in at /video-lab. */
const CLIP_FILTER = "hue-rotate(var(--clip-rotate, 120deg))";

const revealStyle = (i: number) =>
  ({ animationDelay: `${Math.min(i * 0.08, 0.5)}s` }) as React.CSSProperties;

const TagHeader = ({ gym }: { gym: string | null }) => (
  <header className="mx-auto flex w-full max-w-xl items-center md:max-w-2xl justify-between px-6 pt-6">
    <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
      <RyznWordLogo height={28} />
    </Link>
    {gym && (
      <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground sm:text-[0.8125rem]">
        at {prettyGymName(gym)}
      </span>
    )}
  </header>
);

/**
 * Demo slot for one movement. Renders Jack's animation when the exercise
 * has a `videoUrl`; until then the muscle map is the payoff visual (and it
 * moves down into Muscles worked once a video lands).
 */
const DemoSlot = ({ content }: { content: ExerciseContent }) => {
  if (content.videoUrl) {
    return (
      <div className="glass-card overflow-hidden rounded-xl md:rounded-2xl">
        <video
          key={content.videoUrl}
          ref={(el) => { if (el) { el.muted = true; el.play().catch(() => {}); } }}
          className="aspect-video w-full rounded-xl bg-[#EFEFF1] object-contain md:rounded-2xl"
          style={{ filter: CLIP_FILTER }}
          src={content.videoUrl}
          poster={content.posterUrl}
          muted
          autoPlay
          loop
          playsInline
          controls={false}
        />
      </div>
    );
  }
  return (
    <div className="glass-card relative overflow-hidden rounded-2xl">
      <div className="hero-grid" aria-hidden />
      <div className="relative px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
        <EquipmentMuscleMap muscles={content.muscles} />
      </div>
    </div>
  );
};

const MuscleChips = ({ content }: { content: ExerciseContent }) => (
  <div className="flex flex-wrap gap-2">
    {content.muscles.map(({ muscle, role }) => (
      <span
        key={muscle}
        className={
          role === "primary"
            ? "rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-black"
            : "rounded-full border border-primary/25 px-3.5 py-1.5 text-sm font-medium text-muted-foreground"
        }
      >
        {MUSCLE_LABELS[muscle] ?? muscle}
      </span>
    ))}
  </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
    {children}
  </h2>
);

const UnknownTag = () => (
  <main className="flex min-h-screen flex-col bg-background text-foreground">
    <TagHeader gym={null} />
    <div className="flex flex-1 items-center justify-center px-6">
      <div className="glass-card w-full max-w-md rounded-2xl p-8 text-center equipment-reveal">
        <h1 className="text-2xl font-bold">This tag isn&apos;t set up yet</h1>
        <p className="mt-3 text-muted-foreground">
          It&apos;ll be live soon. In the meantime, a trainer at the front desk can help with any
          machine.
        </p>
        <Link
          to="/equipment"
          className="cta-primary mt-6 inline-block rounded-lg bg-primary px-5 py-2.5 font-semibold text-black"
        >
          Browse all equipment
        </Link>
      </div>
    </div>
  </main>
);

const Equipment = () => {
  const { slug } = useParams();
  const [search, setSearch] = useSearchParams();
  const gym = search.get("g");
  const item = getEquipment(slug);

  const exercises = item?.exercises;
  const isStation = !!exercises?.length;
  const selectedSlug = search.get("x");
  const selected = isStation
    ? (exercises!.find((e) => e.slug === selectedSlug) ?? exercises![0])
    : undefined;
  const content: ExerciseContent | undefined = selected ?? item;

  const [group, setGroup] = useState<MuscleGroup | "all">("all");
  const groupsPresent = useMemo(
    () => (isStation ? [...new Set(exercises!.flatMap(exerciseGroups))] : []),
    [exercises, isStation],
  );
  const visibleExercises = isStation
    ? exercises!.filter((e) => group === "all" || exerciseGroups(e).includes(group))
    : [];

  const pick = (exSlug: string) => {
    setSearch(
      (prev) => {
        prev.set("x", exSlug);
        return prev;
      },
      { replace: true },
    );
  };

  useEffect(() => {
    document.title = item
      ? `${selected ? selected.name : item.name} — How to do it | RYZN`
      : "RYZN Equipment";
  }, [item, selected]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!item || !content) return <UnknownTag />;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <TagHeader gym={gym} />

      <div className="mx-auto max-w-xl px-6 pb-16 pt-8 md:max-w-2xl">
        {/* The payoff: what is this, how do I use it */}
        <div className="equipment-reveal" style={revealStyle(0)}>
          <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
            {CATEGORY_LABELS[item.category]}
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{item.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{item.tagline}</p>
        </div>

        {/* Station picker: filter by muscle group, tap the exercise */}
        {isStation && (
          <section className="mt-6 equipment-reveal" style={revealStyle(1)}>
            <div className="-mx-6 overflow-x-auto px-6">
              <div className="flex w-max gap-2">
                {(["all", ...groupsPresent] as (MuscleGroup | "all")[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGroup(g)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                      group === g
                        ? "bg-primary text-black"
                        : "border border-primary/25 text-muted-foreground"
                    }`}
                  >
                    {g === "all" ? "All" : GROUP_LABELS[g]}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleExercises.map((ex) => (
                <button
                  key={ex.slug}
                  onClick={() => pick(ex.slug)}
                  className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    ex.slug === selected?.slug
                      ? "cta-primary bg-primary font-semibold text-black"
                      : "glass-card text-foreground/90"
                  }`}
                >
                  {ex.name}
                </button>
              ))}
              {visibleExercises.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Nothing here for that filter — tap All.
                </p>
              )}
            </div>
          </section>
        )}

        {/* Selected-exercise heading on stations */}
        {isStation && selected && (
          <div className="mt-8" key={selected.slug}>
            <div className="equipment-reveal">
              <h2 className="text-2xl font-bold">{selected.name}</h2>
              <p className="mt-1 text-muted-foreground">{selected.tagline}</p>
            </div>
          </div>
        )}

        <div className="mt-6 equipment-reveal" style={revealStyle(isStation ? 0 : 1)}>
          <DemoSlot content={content} />
        </div>

        <section className="mt-10 equipment-reveal" style={revealStyle(2)}>
          <SectionLabel>How to do it</SectionLabel>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Set up first:</span> {content.setupNote}
          </p>
          <ol className="mt-4 space-y-3">
            {content.steps.map((step, i) => (
              <li key={i} className="glass-card flex items-start gap-4 rounded-2xl p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 equipment-reveal" style={revealStyle(3)}>
          <SectionLabel>Muscles worked</SectionLabel>
          {content.videoUrl && (
            <div className="glass-card mt-4 rounded-2xl px-4 pb-4 pt-6">
              <EquipmentMuscleMap muscles={content.muscles} />
            </div>
          )}
          <div className="mt-4">
            <MuscleChips content={content} />
          </div>
        </section>

        <section className="mt-10 equipment-reveal" style={revealStyle(4)}>
          <SectionLabel>Quick form cues</SectionLabel>
          <ul className="mt-4 space-y-2.5">
            {content.mistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg
                  className="mt-1 shrink-0"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-foreground/90">{m}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Soft funnel — one block, bottom of page, per the no-ad-wall law */}
        <section className="mt-12 equipment-reveal" style={revealStyle(5)}>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="glass-card block rounded-2xl p-6 text-center transition-transform hover:-translate-y-0.5 md:p-8"
          >
            <img src="/favicon.svg" alt="" className="mx-auto h-10 w-10" aria-hidden />
            <h2 className="mt-4 text-xl font-bold">Track this exercise.</h2>
            <p className="mt-1 text-muted-foreground">Watch your muscles light up.</p>
            <span className="mt-5 inline-block">
              <AppStoreBadge />
            </span>
          </a>
        </section>

        <footer
          className="mt-10 text-center text-sm text-muted-foreground equipment-reveal"
          style={revealStyle(6)}
        >
          {gym ? `RYZN at ${prettyGymName(gym)}` : "RYZN"} · Tap any tag on the floor for a guide
        </footer>
      </div>
    </main>
  );
};

export default Equipment;
