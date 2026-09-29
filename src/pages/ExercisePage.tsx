import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Lightbulb, ListOrdered, type LucideIcon } from "lucide-react";
import AppStoreBadge from "@/components/AppStoreBadge";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import { MUSCLE_LABELS, prettyGymName } from "@/data/equipment";
import { EXERCISE_REDIRECTS, LIMB_TOGGLES, getAppExercise } from "@/data/appExercises";

// The tag-tap landing for ONE exercise. Centerpiece = the animation, then
// the explanation. No library chrome — just "Back to RYZN" for anyone who
// wants to wander into the site. Perf budget is gym cellular: the 3D is CSS
// (index.css, "Exercise tag page — soft 3D") plus one rAF spring for the tilt.

const APP_STORE_URL = "https://apps.apple.com/us/app/ryzn/id6761982333";
const CLIP_FILTER = "hue-rotate(var(--clip-rotate, 120deg))";
/* The /scan gallery accordion's curve. Spelled as arbitrary properties because
   tailwindcss-animate also defines duration-* / ease-*, which makes
   duration-[450ms] ambiguous and Tailwind silently drops it. */
const EXPAND_EASE =
  "[transition-duration:450ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const BACK_PILL =
  "depth-raised depth-press inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground";

const revealStyle = (i: number) =>
  ({ animationDelay: `${Math.min(i * 0.08, 0.5)}s` }) as React.CSSProperties;

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
    {children}
  </h2>
);

/* Springs an element toward the pointer by setting --tx/--ty (-1..1), which
   .clip-card turns into rotation plus a counter-shifted shadow. On touch it
   leans toward the finger on press and springs back on release. Refs + rAF
   only, so the tilt never re-renders React. */
const useTilt = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0, raf = 0;
    const tick = () => {
      vx = (vx + (tx - x) * 0.07) * 0.72;
      vy = (vy + (ty - y) * 0.07) * 0.72;
      x += vx;
      y += vy;
      el.style.setProperty("--tx", x.toFixed(3));
      el.style.setProperty("--ty", y.toFixed(3));
      const moving = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > 0.002;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const aim = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      run();
    };
    const settle = () => {
      tx = 0;
      ty = 0;
      run();
    };
    const release = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") settle();
    };
    el.addEventListener("pointermove", aim);
    el.addEventListener("pointerdown", aim);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointerleave", settle);
    el.addEventListener("pointercancel", settle);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", aim);
      el.removeEventListener("pointerdown", aim);
      el.removeEventListener("pointerup", release);
      el.removeEventListener("pointerleave", settle);
      el.removeEventListener("pointercancel", settle);
    };
  }, []);
  return ref;
};

/* The clip as a raised display: floats and tilts toward the pointer. The
   rounding stays on the <video> itself so live playback clips its corners
   exactly like the poster (iOS Safari). */
const ClipStage = ({ videoUrl, posterUrl }: { videoUrl: string; posterUrl?: string }) => {
  const tiltRef = useTilt<HTMLDivElement>();
  return (
    <div className="clip-float relative">
      <div ref={tiltRef} className="clip-card">
        <div className="clip-screen">
          <video
            key={videoUrl}
            ref={(el) => { if (el) { el.muted = true; el.play().catch(() => {}); } }}
            className="block aspect-video w-full rounded-[23px] bg-[#EFEFF1] object-contain"
            style={{ filter: CLIP_FILTER }}
            src={videoUrl}
            poster={posterUrl}
            muted
            autoPlay
            loop
            playsInline
            controls={false}
          />
        </div>
      </div>
    </div>
  );
};

type GuideTab = "how" | "cues";

/* How to do it + Form tips as two raised tiles. Tapping one presses it in,
   grows an accent line under it, and drops a recessed tray below both with its
   list; tapping the other slides the line and the tray's track over to it while
   the height morphs to fit; tapping the pressed tile again closes the tray.
   Both lists stay in the DOM while closed. */
const TileTabs = ({
  setupNote,
  steps,
  cues,
}: {
  setupNote: string;
  steps: string[];
  cues: string[];
}) => {
  const [open, setOpen] = useState<GuideTab | null>(null);
  const [last, setLast] = useState<GuideTab>("how");
  const [instant, setInstant] = useState(false);
  const [reveal, setReveal] = useState(0);
  const [trayH, setTrayH] = useState(0);
  const howRef = useRef<HTMLDivElement>(null);
  const cuesRef = useRef<HTMLDivElement>(null);

  /* Keep the tray exactly as tall as the open list (fonts loading, rotation). */
  useLayoutEffect(() => {
    const page = open === "how" ? howRef.current : open === "cues" ? cuesRef.current : null;
    if (!page) {
      setTrayH(0);
      return;
    }
    const sync = () => setTrayH(page.offsetHeight);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(page);
    return () => ro.disconnect();
  }, [open]);

  const select = (tab: GuideTab) => {
    if (open === tab) {
      setOpen(null);
      return;
    }
    /* From closed onto the other list, jump the track and line under the new
       tile instead of sliding them in (reopening the same tile needs no jump). */
    if (open === null && tab !== last) {
      setInstant(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)));
    }
    setOpen(tab);
    setLast(tab);
    setReveal((n) => n + 1);
  };

  const tiles: { tab: GuideTab; label: string; meta: string; Icon: LucideIcon }[] = [
    { tab: "how", label: "How to do it", meta: `${steps.length} steps`, Icon: ListOrdered },
    { tab: "cues", label: "Form tips", meta: `${cues.length} cues`, Icon: Lightbulb },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-3.5">
        {tiles.map(({ tab, label, meta, Icon }) => (
          <button
            key={tab}
            type="button"
            aria-expanded={open === tab}
            aria-controls="exercise-guide"
            onClick={() => select(tab)}
            className="depth-tile group flex flex-col items-start gap-3 rounded-[22px] p-4 text-left"
          >
            <span className="depth-dimple grid h-10 w-10 place-items-center rounded-[13px]">
              <Icon size={19} strokeWidth={2.2} aria-hidden />
            </span>
            <span className="grid gap-0.5">
              <span className="font-semibold leading-tight">{label}</span>
              <span className="text-[0.8125rem] text-muted-foreground group-aria-expanded:text-primary">
                {meta}
              </span>
            </span>
          </button>
        ))}
      </div>
      {/* The line under the pressed tile: grows out from its center, slides to
          the other tile on a switch, and shrinks away in place on close. From
          closed it first jumps (unanimated) under the tapped tile. */}
      <div className="relative mt-3.5 h-[3px]" aria-hidden>
        <span
          className={`absolute inset-y-0 left-0 w-[calc(50%-7px)] rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.6)] ${
            instant ? "" : `transition-transform ${EXPAND_EASE}`
          }`}
          style={{
            transform: `translateX(${(open ?? last) === "cues" ? "calc(100% + 14px)" : "0px"}) scaleX(${
              open && !instant ? 1 : 0
            })`,
          }}
        />
      </div>
      <div
        id="exercise-guide"
        aria-hidden={!open}
        className={`depth-well overflow-hidden rounded-[26px] transition-[height,margin-top] ${EXPAND_EASE}`}
        style={{ height: trayH, marginTop: open ? 12 : 0 }}
      >
        <div
          className={`flex w-[200%] items-start ${instant ? "" : `transition-transform ${EXPAND_EASE}`}`}
          style={{ transform: `translateX(${(open ?? last) === "cues" ? "-50%" : "0%"})` }}
        >
          <div ref={howRef} className="w-1/2 p-3">
            <p className="px-2 pb-3 pt-1 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Set up first:</span> {setupNote}
            </p>
            <ol key={reveal} className="depth-rise space-y-2.5">
              {steps.map((step, i) => (
                <li
                  key={i}
                  style={{ "--i": i } as React.CSSProperties}
                  className="depth-key flex items-start gap-3.5 rounded-[16px] p-3.5"
                >
                  <span className="depth-dimple grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div ref={cuesRef} className="w-1/2 p-3">
            <ul key={reveal} className="depth-rise space-y-2.5">
              {cues.map((cue, i) => (
                <li
                  key={i}
                  style={{ "--i": i } as React.CSSProperties}
                  className="depth-key rounded-[16px] px-4 py-3.5 text-foreground/90"
                >
                  {cue}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExercisePage = () => {
  const { slug } = useParams();
  const [search] = useSearchParams();
  const gym = search.get("g");
  const ex = getAppExercise(slug);
  /* Equipment-tag galleries append ?back=/scan?id=… so this page can send
     the visitor back to THAT gallery instead of the homepage. Strictly
     validated to a same-origin /scan path, anything else is ignored. */
  const backRaw = search.get("back");
  const galleryBack =
    backRaw && /^\/scan\?id=[A-Za-z0-9-]+(&g=[A-Za-z0-9_-]+)?$/.test(backRaw)
      ? backRaw
      : null;

  /* Some exercises pair a 2-limb base with a separate 1-limb exercise in the
     app. The base page gets a toggle that swaps the single-limb title +
     animation in place, the guide below stays the base exercise's, and the
     single-limb page still exists on its own. */
  const toggle = ex ? LIMB_TOGGLES[ex.appId] : undefined;
  const singleEx = toggle ? getAppExercise(toggle.singleId) : undefined;
  const [singleLimb, setSingleLimb] = useState(false);
  /* A tapped muscle chip lights just that muscle on the map; tap it again
     (or open another exercise) to go back to the full primary/secondary view. */
  const [focus, setFocus] = useState<string | null>(null);

  useEffect(() => {
    setSingleLimb(false);
    setFocus(null);
  }, [slug]);

  useEffect(() => {
    const active = singleLimb && singleEx ? singleEx : ex;
    document.title = active ? `${active.name} | RYZN` : "RYZN";
  }, [ex, singleEx, singleLimb]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  /* Ids retired from the app (e.g. pec_deck → machine_fly) serve their
     replacement instead of "Exercise not found". vercel.json 308s these at
     the edge too, this covers SPA navigation and local dev. */
  const redirectTo = !ex && slug ? EXERCISE_REDIRECTS[slug] : undefined;
  if (redirectTo) {
    const qs = search.toString();
    return <Navigate to={`/exercise/${redirectTo}${qs ? `?${qs}` : ""}`} replace />;
  }

  if (!ex) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-foreground">
        <div className="glass-card w-full max-w-md rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold">Exercise not found</h1>
          <Link
            to="/exercises"
            className="cta-primary mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-black"
          >
            Browse the library
          </Link>
        </div>
      </main>
    );
  }

  /* What the header + animation show right now (base or single-limb). */
  const shown = singleLimb && singleEx ? singleEx : ex;
  const focusLabel = focus ? (MUSCLE_LABELS[focus] ?? focus) : undefined;
  const [bothLabel, oneLabel] =
    toggle?.limb === "arm" ? ["2 Arms", "1 Arm"] : ["2 Legs", "1 Leg"];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-xl px-6 pb-16 pt-6 md:max-w-2xl">
        {/* Back to RYZN + gym co-brand */}
        <div className="flex items-center justify-between equipment-reveal">
          {galleryBack ? (
            /* Plain anchor — /scan is a static page outside the SPA router. */
            <a href={galleryBack} className={BACK_PILL}>
              <ArrowLeft size={16} />
              Back to exercises
            </a>
          ) : (
            <Link to="/" className={BACK_PILL}>
              <ArrowLeft size={16} />
              Back to RYZN
            </Link>
          )}
          {gym && (
            <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              at {prettyGymName(gym)}
            </span>
          )}
        </div>

        {/* Name */}
        <h1 className="depth-title mt-6 text-4xl font-bold leading-tight md:text-5xl equipment-reveal">
          {shown.name}
        </h1>

        {/* Centerpiece: the animation (muscle map until its clip exists) */}
        <div className="mt-6 equipment-reveal" style={revealStyle(1)}>
          {toggle && singleEx && (
            <div
              className="depth-well mb-5 inline-flex items-center gap-1 rounded-full p-1.5"
              role="group"
              aria-label="Switch between two-limb and single-limb versions"
            >
              <button
                type="button"
                aria-pressed={!singleLimb}
                onClick={() => setSingleLimb(false)}
                className={
                  singleLimb
                    ? "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                    : "depth-lit rounded-full px-4 py-2 text-sm font-semibold"
                }
              >
                {bothLabel}
              </button>
              <button
                type="button"
                aria-pressed={singleLimb}
                onClick={() => setSingleLimb(true)}
                className={
                  singleLimb
                    ? "depth-lit rounded-full px-4 py-2 text-sm font-semibold"
                    : "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                }
              >
                {oneLabel}
              </button>
            </div>
          )}
          {shown.videoUrl ? (
            <ClipStage videoUrl={shown.videoUrl} posterUrl={shown.posterUrl} />
          ) : (
            <div className="depth-raised relative overflow-hidden rounded-[28px]">
              <div className="hero-grid" aria-hidden />
              <div className="relative px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
                <EquipmentMuscleMap muscles={ex.muscles} focus={focus} focusLabel={focusLabel} />
              </div>
            </div>
          )}
        </div>

        {/* The explanation: tile tabs */}
        <section className="mt-9 equipment-reveal" style={revealStyle(2)}>
          <TileTabs key={ex.appId} setupNote={ex.setupNote} steps={ex.steps} cues={ex.mistakes} />
        </section>

        <section className="mt-10 equipment-reveal" style={revealStyle(3)}>
          <SectionLabel>Muscles worked</SectionLabel>
          {ex.videoUrl && (
            <div className="depth-well mt-4 rounded-[28px] px-4 pb-5 pt-6">
              <EquipmentMuscleMap muscles={ex.muscles} focus={focus} focusLabel={focusLabel} />
            </div>
          )}
          {/* Inline-block chips, centered: text-balance evens out the rows the
              way it does for words, so 4 chips wrap 2 + 2 rather than 3 + 1.
              Lit chip = lit muscle: primaries at rest, only the tapped one when
              a chip is focused. */}
          <div className="mt-4 text-balance text-center leading-none">
            {ex.muscles.map(({ muscle, role }) => {
              const lit = focus ? focus === muscle : role === "primary";
              return (
                <button
                  key={muscle}
                  type="button"
                  aria-pressed={focus === muscle}
                  onClick={() => setFocus((f) => (f === muscle ? null : muscle))}
                  className={`m-[5px] rounded-full px-4 py-2 text-sm active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [-webkit-tap-highlight-color:transparent] ${
                    lit ? "depth-lit font-semibold" : "depth-chip font-medium text-muted-foreground"
                  }`}
                >
                  {MUSCLE_LABELS[muscle] ?? muscle}
                </button>
              );
            })}
          </div>
        </section>

        {/* One soft CTA, bottom — the whole card is the tap target */}
        <section className="mt-12 equipment-reveal" style={revealStyle(4)}>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="depth-raised depth-press block rounded-[30px] p-6 text-center md:p-8"
          >
            <span className="depth-raised mx-auto grid h-16 w-16 place-items-center rounded-[20px]" aria-hidden>
              <img src="/favicon.svg" alt="" className="h-10 w-10" />
            </span>
            <h2 className="mt-5 text-xl font-bold">Track this exercise.</h2>
            <p className="mt-1 text-muted-foreground">Watch your muscles light up.</p>
            <span className="mt-5 inline-block">
              <AppStoreBadge />
            </span>
          </a>
        </section>

        <footer
          className="mt-8 text-center text-sm text-muted-foreground equipment-reveal"
          style={revealStyle(5)}
        >
          {gym ? `RYZN at ${prettyGymName(gym)}` : "RYZN"} · Tap any tag on the floor for a guide
        </footer>
      </div>
    </main>
  );
};

export default ExercisePage;
