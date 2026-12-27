import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import Clip from '@/components/Clip';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { APP_EXERCISES, APP_GROUPS, type AppExercise } from '@/data/appExercises';
import { MUSCLE_LABELS } from '@/data/equipment';
import { sentence } from '@/lib/text';
import { usePageTitle } from '@/lib/usePageTitle';

const chip = (on: boolean) =>
  `min-h-[44px] shrink-0 rounded-full px-5 text-[0.9375rem] font-medium transition-colors ${
    on ? 'bg-primary text-white' : 'bg-secondary text-foreground hover:bg-muted'
  }`;

/** A quick look without leaving the list. ?x=<slug> in the address opens it,
 *  so it can be shared and Back works. */
const QuickLook = ({ ex, onClose }: { ex: AppExercise; onClose: () => void }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = before;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="quick-title"
      data-lenis-prevent
      className="m-auto max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-[28px] bg-background p-0 text-foreground outline-none ring-1 ring-[#48484C] backdrop:bg-black/60"
    >
      <div className="p-5 md:p-9">
        <div className="flex items-start justify-between gap-4">
          <h2 id="quick-title" className="text-3xl font-bold leading-tight md:text-4xl">
            {ex.name}
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary hover:bg-muted"
          >
            <X size={20} aria-hidden />
          </button>
        </div>
        <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Clip slug={ex.slug} alt={`${ex.name}, with the working muscles in blue`} eager />
            <p className="mt-4 text-center text-muted-foreground">
              {ex.muscles.map(({ muscle }) => MUSCLE_LABELS[muscle] ?? muscle).join(', ')}
            </p>
          </div>
          <div>
            <p className="leading-relaxed text-muted-foreground">{sentence(ex.setupNote)}</p>
            <ol className="rows mt-1">
              {ex.steps.map((s, i) => (
                <li key={i} className="flex gap-4 py-3.5 leading-relaxed">
                  <span className="w-4 shrink-0 font-display text-lg font-semibold text-primary">
                    {i + 1}
                  </span>
                  {sentence(s)}
                </li>
              ))}
            </ol>
            <Link to={`/exercise/${ex.appId}`} className="btn btn-blue mt-5">
              Open the full guide
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
};

const ExerciseLibrary = () => {
  usePageTitle('Exercises');
  const [search, setSearch] = useSearchParams();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const [equip, setEquip] = useState<string | null>(null);

  const equipment = useMemo(
    () =>
      group === 'all'
        ? []
        : [...new Set(APP_EXERCISES.filter((e) => e.group === group).map((e) => e.equipment))].sort(),
    [group],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APP_EXERCISES.filter(
      (e) =>
        (group === 'all' || e.group === group) &&
        (!equip || e.equipment === equip) &&
        (!q || e.name.toLowerCase().includes(q) || e.equipment.toLowerCase().includes(q)),
    );
  }, [query, group, equip]);

  const slug = search.get('x');
  const selected = slug ? APP_EXERCISES.find((e) => e.slug === slug) : undefined;
  const select = (next: string | null) =>
    setSearch(
      (prev) => {
        if (next) prev.set('x', next);
        else prev.delete('x');
        return prev;
      },
      { replace: true, preventScrollReset: true },
    );

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-[1200px] px-6 pb-16 pt-28">
        <h1 className="h-section">All {APP_EXERCISES.length} exercises</h1>

        <div className="relative mt-7 max-w-lg">
          <Search
            size={18}
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search exercises"
            placeholder="Search by name or equipment"
            className="field min-h-[48px] !rounded-full !pl-11"
          />
        </div>

        <div
          role="group"
          aria-label="Muscle group"
          className="hide-scrollbar -mx-6 mt-5 flex gap-2 overflow-x-auto px-6 py-1"
        >
          {['all', ...APP_GROUPS].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => {
                setGroup(g);
                setEquip(null);
              }}
              className={chip(group === g)}
            >
              {g === 'all' ? 'All' : g}
            </button>
          ))}
        </div>
        {equipment.length > 1 && (
          <div
            role="group"
            aria-label="Equipment"
            className="hide-scrollbar -mx-6 mt-2 flex gap-2 overflow-x-auto px-6 py-1"
          >
            {equipment.map((eq) => (
              <button
                key={eq}
                type="button"
                aria-pressed={equip === eq}
                onClick={() => setEquip(equip === eq ? null : eq)}
                className={chip(equip === eq)}
              >
                {eq}
              </button>
            ))}
          </div>
        )}

        <p role="status" className="mt-6 text-muted-foreground">
          {visible.length === 0
            ? 'Nothing found. Try another word, or pick All.'
            : `${visible.length} exercise${visible.length === 1 ? '' : 's'}`}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {visible.map((e, i) => (
            <li key={e.slug} style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 230px' }}>
              <button
                type="button"
                onClick={() => select(e.slug)}
                className="group block w-full rounded-lg text-left"
              >
                <Clip slug={e.slug} small eager={i < 4} />
                <span className="mt-2 block font-medium leading-snug group-hover:text-primary">
                  {e.name}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{e.equipment}</span>
              </button>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      {selected && <QuickLook key={selected.slug} ex={selected} onClose={() => select(null)} />}
    </>
  );
};

export default ExerciseLibrary;
