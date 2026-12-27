import { useEffect, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Pause, Play } from 'lucide-react';
import AppStoreBadge from '@/components/AppStoreBadge';
import Clip from '@/components/Clip';
import RyznWordLogo from '@/components/RyznWordLogo';
import EquipmentMuscleMap from '@/components/equipment/EquipmentMuscleMap';
import { MUSCLE_LABELS, prettyGymName } from '@/data/equipment';
import { EXERCISE_REDIRECTS, LIMB_TOGGLES, getAppExercise } from '@/data/appExercises';
import { sentence } from '@/lib/text';
import { usePageTitle } from '@/lib/usePageTitle';

// Where a tag tap lands, and what the app opens for "how do I do this". Someone
// is standing at the machine on gym signal: clip first, then the steps, and
// nothing in the way.

const BACK = 'inline-flex min-h-[44px] items-center gap-2 text-muted-foreground transition-colors hover:text-foreground';

const ExercisePage = () => {
  const { slug } = useParams();
  const [search] = useSearchParams();
  const gym = search.get('g');
  const ex = getAppExercise(slug);

  /* Galleries opened from a machine's tag add ?back=/scan?id=… so Back returns
     to that machine. Only our own /scan path is accepted. */
  const backRaw = search.get('back');
  const galleryBack =
    backRaw && /^\/scan\?id=[A-Za-z0-9-]+(&g=[A-Za-z0-9_-]+)?$/.test(backRaw) ? backRaw : null;

  /* Some lifts have a one-arm or one-leg twin in the app. The switch swaps the
     name and clip here; the twin also has its own page. */
  const toggle = ex ? LIMB_TOGGLES[ex.appId] : undefined;
  const singleEx = toggle ? getAppExercise(toggle.singleId) : undefined;
  const [single, setSingle] = useState(false);
  const [focus, setFocus] = useState<string | null>(null);
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const shown = single && singleEx ? singleEx : ex;

  useEffect(() => {
    setSingle(false);
    setFocus(null);
    window.scrollTo(0, 0);
  }, [slug]);

  usePageTitle(shown ? shown.name : 'Exercise not found');

  /* Ids the app has retired open their replacement. */
  const redirectTo = !ex && slug ? EXERCISE_REDIRECTS[slug] : undefined;
  if (redirectTo) {
    const qs = search.toString();
    return <Navigate to={`/exercise/${redirectTo}${qs ? `?${qs}` : ''}`} replace />;
  }

  if (!ex || !shown) {
    return (
      <main id="main" className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center px-6">
        <h1 className="h-section">We do not have this exercise.</h1>
        <p className="lede mt-4">It may have a new name.</p>
        <Link to="/exercises" className="btn btn-blue mt-8">
          Browse all exercises
        </Link>
      </main>
    );
  }

  const [both, one] = toggle?.limb === 'arm' ? ['Two arms', 'One arm'] : ['Two legs', 'One leg'];

  return (
    <div className="mx-auto max-w-[1080px] px-6 pb-20">
      <header className="flex h-16 items-center justify-between gap-4">
        {galleryBack ? (
          /* A plain link: /scan is outside the app's router. */
          <a href={galleryBack} className={BACK}>
            <ArrowLeft size={20} aria-hidden />
            Back
          </a>
        ) : (
          <Link to="/exercises" className={BACK}>
            <ArrowLeft size={20} aria-hidden />
            All exercises
          </Link>
        )}
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={22} />
        </Link>
      </header>

      <main id="main">
        <h1 className="mt-3 text-4xl font-bold leading-[1.05] md:text-6xl">{shown.name}</h1>
        {gym && <p className="mt-2 text-muted-foreground">at {prettyGymName(gym)}</p>}

        {toggle && singleEx && (
          <div
            role="group"
            aria-label="Version"
            className="mt-6 inline-flex rounded-full bg-secondary p-1"
          >
            {[
              { label: both, value: false },
              { label: one, value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={single === o.value}
                onClick={() => setSingle(o.value)}
                className={`min-h-[44px] rounded-full px-5 text-[0.9375rem] font-medium transition-colors ${
                  single === o.value
                    ? 'bg-[#56565B] text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        )}

        <div className="relative -mx-6 mt-4 md:mx-0">
          <Clip
            slug={shown.slug}
            alt={`${shown.name}, with the working muscles in blue`}
            eager
            paused={paused}
          />
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play clip' : 'Pause clip'}
            className="absolute bottom-3 right-4 grid h-11 w-11 place-items-center rounded-full bg-secondary/80 text-foreground hover:bg-muted"
          >
            {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          </button>
        </div>

        <div className="mt-8 grid gap-14 md:grid-cols-[1.35fr_1fr] md:gap-16">
          <div>
            <section>
              <h2 className="text-2xl font-semibold">How to do it</h2>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-foreground">
                {sentence(ex.setupNote)}
              </p>
              <ol className="rows mt-2">
                {ex.steps.map((step, i) => (
                  <li key={i} className="flex gap-5 py-4 text-[1.0625rem] leading-relaxed">
                    <span className="w-5 shrink-0 font-display text-xl font-semibold leading-[1.6rem] text-primary">
                      {i + 1}
                    </span>
                    {sentence(step)}
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Form tips</h2>
              <ul className="rows mt-2">
                {ex.mistakes.map((tip, i) => (
                  <li key={i} className="py-4 text-[1.0625rem] leading-relaxed">
                    {sentence(tip)}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h2 className="text-2xl font-semibold">Muscles</h2>
            {/* Tap a name and only that muscle stays lit; tap again for all. */}
            <div className="mt-4 flex flex-wrap gap-2">
              {ex.muscles.map(({ muscle }) => (
                <button
                  key={muscle}
                  type="button"
                  aria-pressed={focus === muscle}
                  onClick={() => setFocus((f) => (f === muscle ? null : muscle))}
                  className={`min-h-[44px] rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${
                    focus === muscle ? 'bg-primary text-white' : 'bg-secondary hover:bg-muted'
                  }`}
                >
                  {MUSCLE_LABELS[muscle] ?? muscle}
                </button>
              ))}
            </div>
            <div className="mt-8">
              <EquipmentMuscleMap
                muscles={ex.muscles}
                focus={focus}
                focusLabel={focus ? (MUSCLE_LABELS[focus] ?? focus) : undefined}
              />
            </div>
          </section>
        </div>

        <section className="mt-16 flex flex-col items-start gap-6 border-t pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Log this exercise in RYZN</h2>
            <p className="mt-1.5 text-muted-foreground">
              It remembers your weights and shows the muscles you trained.
            </p>
          </div>
          <AppStoreBadge />
        </section>
      </main>
    </div>
  );
};

export default ExercisePage;
