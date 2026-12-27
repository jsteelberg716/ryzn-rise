import { useState } from 'react';
import { Link } from 'react-router-dom';
import Clip from '@/components/Clip';
import EquipmentMuscleMap from '@/components/equipment/EquipmentMuscleMap';
import { HOME_EXERCISES } from '@/data/homeExercises';
import { EXERCISE_COUNT } from '@/lib/site';

/** Pick a lift, watch it, see what it trains. The clips and the body are the
 *  ones in the app. */
const ExerciseDemo = () => {
  const [slug, setSlug] = useState(HOME_EXERCISES[0].slug);
  const ex = HOME_EXERCISES.find((e) => e.slug === slug)!;

  return (
    <section id="features" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-28">
      <h2 className="h-section max-w-[18ch]">See which muscles every lift trains.</h2>
      <p className="lede mt-5 max-w-[36rem]">
        As you log sets, the body in RYZN fills in blue. After a week you can see what you trained
        and what you skipped.
      </p>

      <div
        role="group"
        aria-label="Pick an exercise"
        className="hide-scrollbar -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 py-1"
      >
        {HOME_EXERCISES.map((e) => (
          <button
            key={e.slug}
            type="button"
            aria-pressed={e.slug === slug}
            onClick={() => setSlug(e.slug)}
            className={`min-h-[44px] shrink-0 rounded-full px-5 text-[0.9375rem] font-medium transition-colors ${
              e.slug === slug
                ? 'bg-primary text-white'
                : 'bg-secondary text-foreground hover:bg-muted'
            }`}
          >
            {e.short}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
        <Clip slug={ex.slug} alt={`${ex.name}, with the working muscles in blue`} />
        <EquipmentMuscleMap muscles={ex.muscles} size="max-w-[190px]" />
      </div>

      <p className="mt-10 text-[1.0625rem] text-muted-foreground">
        There are {EXERCISE_COUNT} of these, each with steps and form tips.{' '}
        <Link to="/exercises" className="text-link">
          Browse all exercises
        </Link>
      </p>
    </section>
  );
};

export default ExerciseDemo;
