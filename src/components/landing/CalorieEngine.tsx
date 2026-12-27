import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAMPLES, heartRateCalories, ryznCalories } from '@/lib/calories';

const Bar = ({ label, value, max, blue }: { label: string; value: number; max: number; blue?: boolean }) => (
  <div>
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[1.0625rem]">{label}</span>
      <span className="font-display text-3xl font-semibold tabular-nums">
        {value}
        <span className="ml-1.5 font-sans text-base font-normal text-muted-foreground">kcal</span>
      </span>
    </div>
    <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary">
      <div
        className={`h-full origin-left rounded-full transition-transform duration-500 ease-out ${blue ? 'bg-primary' : 'bg-[#8E8E93]'}`}
        style={{ transform: `scaleX(${value / max})` }}
      />
    </div>
  </div>
);

const CalorieEngine = () => {
  const [id, setId] = useState(EXAMPLES[0].id);
  const w = EXAMPLES.find((e) => e.id === id)!;
  const ryzn = ryznCalories(w);
  const heart = heartRateCalories(w);
  const max = Math.max(...EXAMPLES.map(heartRateCalories));

  return (
    <section id="how-it-works" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-28">
      <span id="calorie-engine" />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">Calories from the weight you moved.</h2>
          <p className="lede mt-5">
            A heavy set makes your heart race, but so does a warm room. RYZN starts with the work
            itself: how much you lifted, how far, and how many times. Then it adds your heart rate
            and the time between sets.
          </p>
          <p className="mt-6">
            <Link to="/validation" className="text-link text-[1.0625rem]">
              See the math
            </Link>
          </p>
        </div>

        <div>
          <div role="group" aria-label="Pick a workout" className="flex rounded-full bg-secondary p-1">
            {EXAMPLES.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={e.id === id}
                onClick={() => setId(e.id)}
                className={`min-h-[44px] flex-1 rounded-full px-2 text-sm font-medium transition-colors sm:text-[0.9375rem] ${
                  e.id === id ? 'bg-[#56565B] text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {e.label}
              </button>
            ))}
          </div>
          <p className="mt-6 text-muted-foreground">
            {w.who}. {w.minutes} minutes, {w.volumeKg.toLocaleString('en-US')} kg lifted in total,
            average heart rate {w.avgHR}.
          </p>
          <div className="mt-8 space-y-8">
            <Bar label="Heart rate formula" value={heart} max={max} />
            <Bar label="RYZN" value={ryzn.total} max={max} blue />
          </div>
          <p className="mt-8 text-[0.9375rem] leading-relaxed text-muted-foreground">
            An example, worked out with both formulas. Both are estimates, and RYZN has not been
            tested against a lab yet.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CalorieEngine;
