import { useEffect, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AppStoreBadge from "@/components/AppStoreBadge";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import { MUSCLE_LABELS, prettyGymName } from "@/data/equipment";
import { EXERCISE_REDIRECTS, LIMB_TOGGLES, getAppExercise } from "@/data/appExercises";

// The tag-tap landing for ONE exercise. Centerpiece = the animation, then
// the explanation. No library chrome — just "Back to RYZN" for anyone who
// wants to wander into the site. Perf budget is gym cellular.

const APP_STORE_URL = "https://apps.apple.com/us/app/ryzn/id6761982333";
const CLIP_FILTER = "hue-rotate(var(--clip-rotate, 120deg))";

const revealStyle = (i: number) =>
  ({ animationDelay: `${Math.min(i * 0.08, 0.5)}s` }) as React.CSSProperties;

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
    {children}
  </h2>
);

const ExercisePage = () => {
  const { slug } = useParams();
  const [search] = useSearchParams();
  const gym = search.get("g");
  const ex = getAppExercise(slug);
  /* Equipment-tag galleries append ?back=/scan?id=… so this page can send
     the visitor back to THAT gallery instead of the homepage. Strictly
     validated to a same-origin /scan path — anything else is ignored. */
  const backRaw = search.get("back");
  const galleryBack =
    backRaw && /^\/scan\?id=[A-Za-z0-9-]+(&g=[A-Za-z0-9_-]+)?$/.test(backRaw)
      ? backRaw
      : null;

  /* Some exercises pair a 2-limb base with a separate 1-limb exercise in the
     app. The base page gets a toggle that swaps the single-limb title +
     animation in place — the guide below stays the base exercise's, and the
     single-limb page still exists on its own. */
  const toggle = ex ? LIMB_TOGGLES[ex.appId] : undefined;
  const singleEx = toggle ? getAppExercise(toggle.singleId) : undefined;
  const [singleLimb, setSingleLimb] = useState(false);

  useEffect(() => setSingleLimb(false), [slug]);

  useEffect(() => {
    const active = singleLimb && singleEx ? singleEx : ex;
    document.title = active ? `${active.name} | RYZN` : "RYZN";
  }, [ex, singleEx, singleLimb]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  /* Ids retired from the app (e.g. pec_deck → machine_fly) serve their
     replacement instead of "Exercise not found". vercel.json 308s these at
     the edge too — this covers SPA navigation and local dev. */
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
  const [bothLabel, oneLabel] =
    toggle?.limb === "arm" ? ["2 Arms", "1 Arm"] : ["2 Legs", "1 Leg"];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-xl px-6 pb-16 pt-6 md:max-w-2xl">
        {/* Back to RYZN + gym co-brand */}
        <div className="flex items-center justify-between equipment-reveal">
          {galleryBack ? (
            /* Plain anchor — /scan is a static page outside the SPA router. */
            <a
              href={galleryBack}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} />
              Back to exercises
            </a>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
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
        <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl equipment-reveal">
          {shown.name}
        </h1>

        {/* Centerpiece: the animation (muscle map until its clip exists) */}
        <div className="mt-5 equipment-reveal" style={revealStyle(1)}>
          {toggle && singleEx && (
            <div
              className="mb-3 inline-flex items-center rounded-full border border-primary/25 p-1"
              role="group"
              aria-label="Switch between two-limb and single-limb versions"
            >
              <button
                type="button"
                aria-pressed={!singleLimb}
                onClick={() => setSingleLimb(false)}
                className={
                  singleLimb
                    ? "rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    : "rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-black"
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
                    ? "rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-black"
                    : "rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {oneLabel}
              </button>
            </div>
          )}
          {shown.videoUrl ? (
            /* 40px (rounded-2xl) reads elegant at desktop width but swallows
               the corners of a ~360px phone video — step down to 24px there. */
            <div className="glass-card overflow-hidden rounded-xl md:rounded-2xl">
              <video
                key={shown.videoUrl}
                ref={(el) => { if (el) { el.muted = true; el.play().catch(() => {}); } }}
                className="aspect-video w-full rounded-xl bg-[#EFEFF1] object-contain md:rounded-2xl"
                style={{ filter: CLIP_FILTER }}
                src={shown.videoUrl}
                poster={shown.posterUrl}
                muted
                autoPlay
                loop
                playsInline
                controls={false}
              />
            </div>
          ) : (
            <div className="glass-card relative overflow-hidden rounded-2xl">
              <div className="hero-grid" aria-hidden />
              <div className="relative px-4 pb-4 pt-6 sm:px-6 sm:pt-8">
                <EquipmentMuscleMap muscles={ex.muscles} />
              </div>
            </div>
          )}
        </div>

        {/* The explanation */}
        <section className="mt-8 equipment-reveal" style={revealStyle(2)}>
          <SectionLabel>How to do it</SectionLabel>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Set up first:</span> {ex.setupNote}
          </p>
          <ol className="mt-4 space-y-3">
            {ex.steps.map((step, i) => (
              <li key={i} className="glass-card flex items-start gap-4 rounded-2xl p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8 equipment-reveal" style={revealStyle(3)}>
          <SectionLabel>Muscles worked</SectionLabel>
          {ex.videoUrl && (
            <div className="mt-4">
              <EquipmentMuscleMap muscles={ex.muscles} />
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {ex.muscles.map(({ muscle, role }) => (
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
        </section>

        <section className="mt-8 equipment-reveal" style={revealStyle(4)}>
          <SectionLabel>Quick form cues</SectionLabel>
          <ul className="mt-4 space-y-2.5">
            {ex.mistakes.map((m, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg className="mt-1 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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

        {/* One soft CTA, bottom — the whole card is the tap target */}
        <section className="mt-10 equipment-reveal" style={revealStyle(5)}>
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
          className="mt-8 text-center text-sm text-muted-foreground equipment-reveal"
          style={revealStyle(6)}
        >
          {gym ? `RYZN at ${prettyGymName(gym)}` : "RYZN"} · Tap any tag on the floor for a guide
        </footer>
      </div>
    </main>
  );
};

export default ExercisePage;
