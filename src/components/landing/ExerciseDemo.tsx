import { useState } from 'react';
import { Link } from 'react-router-dom';
import Man from './Man';
import Say from './Say';
import { HOME_EXERCISES } from '@/data/homeExercises';
import { EXERCISE_COUNT } from '@/lib/site';

/** Pick a lift, watch it. The working muscles are blue in the film itself, and
 *  its background is cut away so the light behind it shows. */
const ExerciseDemo = () => {
  const [slug, setSlug] = useState(HOME_EXERCISES[0].slug);
  const ex = HOME_EXERCISES.find((e) => e.slug === slug)!;

  return (
    <section id="features" className="panel">
      <div className="panel-in text-center">
        <h2 className="h-section">
          <Say lines={['See what every lift works.']} />
        </h2>
        <div className="show mx-auto my-5 w-full max-w-[calc(57svh*16/9)]">
          <Man
            key={ex.slug}
            film={`lifts/${ex.slug}`}
            alt={`${ex.name}, with the working muscles in blue`}
            width={960}
            height={532}
            className="h-auto w-full"
          />
        </div>
        <div
          role="group"
          aria-label="Pick an exercise"
          className="show hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 py-1 sm:justify-center"
        >
          {HOME_EXERCISES.map((e) => (
            <button
              key={e.slug}
              type="button"
              aria-pressed={e.slug === slug}
              onClick={() => setSlug(e.slug)}
              className={`min-h-[44px] shrink-0 rounded-full px-5 text-[0.9375rem] font-medium transition-colors ${
                e.slug === slug ? 'bg-primary text-white' : 'bg-secondary text-foreground hover:bg-muted'
              }`}
            >
              {e.short}
            </button>
          ))}
        </div>
        <p className="show mt-6">
          <Link to="/exercises" className="text-link text-[1.0625rem]">
            All {EXERCISE_COUNT} exercises
          </Link>
        </p>
      </div>
    </section>
  );
};

export default ExerciseDemo;
