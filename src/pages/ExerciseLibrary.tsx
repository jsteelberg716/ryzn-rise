import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import { APP_EXERCISES, APP_GROUPS, type AppExercise } from "@/data/appExercises";

// Public Exercise Library — gallery of live-playing animations. Tabs filter
// by muscle group, then equipment. Click a card to expand its guide.
// Videos only play while on screen so 239 clips stay smooth.

/* Retints the clips' red highlight to the visitor's theme accent —
   --clip-rotate is set by the theme system (120deg = emerald default). */
const CLIP_FILTER = "hue-rotate(var(--clip-rotate, 120deg))";

const DIFF_LABEL: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

/* Cards are cheap poster images until they near the viewport, then upgrade
   to a playing video — and drop back to an image when they leave. Keeps the
   live-decoder count ~a dozen instead of 239 (browsers cap media elements)
   and cuts scroll jank. */
const GalleryVideo = ({ src, poster, className }: { src: string; poster: string; className?: string }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  /* rounded-t-xl on the media itself: iOS WebKit lets live <video> escape an
     ancestor's border-radius clip, so cards intermittently showed square
     corners once a clip went live while postered cards stayed rounded. */
  const cls = className ?? "aspect-video w-full rounded-t-xl bg-[#EFEFF1] object-contain";
  return (
    <div ref={wrapRef}>
      {live ? (
        <video
          ref={(el) => { if (el) { el.muted = true; el.play().catch(() => {}); } }}
          className={cls}
          style={{ filter: CLIP_FILTER }}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="none"
        />
      ) : (
        <img
          className={cls}
          style={{ filter: CLIP_FILTER }}
          src={poster}
          alt=""
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
};

const Detail = ({ ex }: { ex: AppExercise }) => (
  <div className="relative p-5 md:p-8">
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      {/* Left: words */}
      <div>
        <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
          {ex.equipment} · {DIFF_LABEL[ex.difficulty] ?? ex.difficulty}
          {ex.isTimer && " · timed hold"}
        </p>
        <h2 className="mt-1 text-3xl font-bold md:text-4xl">{ex.name}</h2>
        <p className="mt-2 text-muted-foreground">{ex.tagline}</p>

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

      {/* Right: graphics */}
      <div className="order-first flex flex-col gap-4 lg:order-none lg:self-start">
        <div className="overflow-hidden rounded-xl border border-white/5">
          <GalleryVideo
            key={ex.videoUrl}
            src={ex.videoUrl}
            poster={ex.posterUrl}
            className="aspect-video w-full rounded-xl bg-[#EFEFF1] object-contain"
          />
        </div>
        {ex.muscles.length > 0 && (
          <div className="px-2 pt-3">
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
  const [group, setGroup] = useState<string>("all");
  const [equip, setEquip] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Exercise Library | RYZN";
  }, []);

  const equipmentOptions = useMemo(() => {
    if (group === "all") return [];
    return [...new Set(APP_EXERCISES.filter((ex) => ex.group === group).map((ex) => ex.equipment))].sort();
  }, [group]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APP_EXERCISES.filter(
      (ex) =>
        (group === "all" || ex.group === group) &&
        (!equip || ex.equipment === equip) &&
        (!q || ex.name.toLowerCase().includes(q) || ex.equipment.toLowerCase().includes(q)),
    );
  }, [query, group, equip]);

  const selectedSlug = search.get("x");
  const selected = selectedSlug
    ? (APP_EXERCISES.find((ex) => ex.slug === selectedSlug) ?? null)
    : null;

  const setSlug = (slug: string | null) =>
    setSearch(
      (prev) => {
        if (slug) prev.set("x", slug);
        else prev.delete("x");
        return prev;
      },
      { replace: true },
    );

  const pick = (slug: string) => setSlug(selected?.slug === slug ? null : slug);

  /* Lightbox open: lock page scroll, close on Escape. */
  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.slug]);

  /* Changing filters clears the expanded card so the big view never shows
     something outside the current tab. */
  const changeGroup = (g: string) => {
    setGroup(g);
    setEquip(null);
    setSlug(null);
  };
  const changeEquip = (eq: string | null) => {
    setEquip(eq);
    setSlug(null);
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
            placeholder={`Search ${APP_EXERCISES.length} exercises…`}
            className="w-full max-w-xs rounded-lg border border-primary/20 bg-black/20 px-4 py-2.5 text-foreground placeholder:text-muted-foreground/60 focus:border-primary/50 focus:outline-none"
          />
        </div>

        {/* Muscle group tabs */}
        <div className="-mx-6 mt-4 overflow-x-auto px-6 equipment-reveal">
          <div className="flex w-max gap-2">
            {["all", ...APP_GROUPS].map((g) => (
              <button
                key={g}
                onClick={() => changeGroup(g)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  group === g
                    ? "bg-primary text-black"
                    : "border border-primary/25 text-muted-foreground"
                }`}
              >
                {g === "all" ? "All" : g}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment filter for the chosen group */}
        {equipmentOptions.length > 0 && (
          <div className="-mx-6 mt-3 overflow-x-auto px-6 equipment-reveal" key={group}>
            <div className="flex w-max gap-2">
              {equipmentOptions.map((eq) => {
                const active = equip === eq;
                return (
                  <button
                    key={eq}
                    onClick={() => changeEquip(active ? null : eq)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? "border border-primary bg-primary/15 text-primary"
                        : "border border-white/10 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {eq}
                  </button>
                );
              })}
            </div>
          </div>
        )}


        {/* Gallery — every card's animation plays while on screen */}
        <p className="mt-6 text-sm text-muted-foreground">
          {visible.length === 0
            ? "No matches — try All."
            : `${visible.length} exercise${visible.length === 1 ? "" : "s"}`}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((ex) => {
            const active = ex.slug === selected?.slug;
            return (
              <button
                key={ex.slug}
                onClick={() => pick(ex.slug)}
                style={{ contentVisibility: "auto", containIntrinsicSize: "auto 260px" } as React.CSSProperties}
                className={`glass-card group isolate overflow-hidden rounded-xl text-left transition-transform hover:-translate-y-1 ${
                  active ? "!border-primary/70" : ""
                }`}
              >
                <GalleryVideo src={ex.videoUrl} poster={ex.posterUrl} />
                <div className="p-3">
                  <p className="text-sm font-semibold leading-tight group-hover:text-primary">
                    {ex.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {ex.equipment} · {DIFF_LABEL[ex.difficulty] ?? ex.difficulty}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox — the gallery stays exactly where you left it */}
      {selected && (
        <div
          className="fixed inset-0 z-[1100] overflow-y-auto bg-black/35 p-4 pt-14 md:flex md:items-center md:justify-center md:pt-4"
          onClick={() => setSlug(null)}
        >
          {/* Mobile-only close — the card fills most of the phone screen, so
              "tap outside" barely exists there. Desktop keeps click-off/Esc. */}
          <button
            onClick={() => setSlug(null)}
            aria-label="Close"
            className="fixed right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md md:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
            </svg>
          </button>
          <div
            className="liquid-glass mx-auto w-full max-w-4xl rounded-2xl equipment-reveal"
            onClick={(e) => e.stopPropagation()}
          >
            <Detail ex={selected} />
          </div>
        </div>
      )}
    </main>
  );
};

export default ExerciseLibrary;
