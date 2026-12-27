import { useState } from 'react';
import { Link } from 'react-router-dom';
import Say from './Say';
import { useCount } from '@/lib/useCount';
import { EXAMPLES, heartRateCalories, ryznCalories } from '@/lib/calories';

const Bar = ({ label, value, max, blue }: { label: string; value: number; max: number; blue?: boolean }) => {
  const { ref, shown, seen } = useCount<HTMLDivElement>(value);
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[1.0625rem]">{label}</span>
        <span className="font-display text-4xl font-semibold tabular-nums lg:text-6xl">
          <span aria-hidden>{shown}</span>
          <span className="sr-only">{value}</span>
          <span className="ml-1.5 font-sans text-base font-normal text-muted-foreground">kcal</span>
        </span>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary lg:h-4">
        <div
          className={`h-full origin-left rounded-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${blue ? 'bg-primary' : 'bg-[#8E8E93]'}`}
          style={{ transform: `scaleX(${seen ? value / max : 0})` }}
        />
      </div>
    </div>
  );
};

const CalorieEngine = () => {
  const [id, setId] = useState(EXAMPLES[0].id);
  const w = EXAMPLES.find((e) => e.id === id)!;
  const ryzn = ryznCalories(w);
  const heart = heartRateCalories(w);
  const max = Math.max(...EXAMPLES.map(heartRateCalories));

  return (
    <section id="how-it-works" className="panel">
      <span id="calorie-engine" />
      <div className="panel-in grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <h2 className="h-loud">
            <Say lines={['Calories from', 'the weight', 'you moved.']} />
          </h2>
          <p className="show mt-5">
            <Link to="/validation" className="text-link text-[1.0625rem]">
              See the math
            </Link>
          </p>
        </div>

        <div className="show">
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
          <div className="mt-8 space-y-8">
            <Bar label="Heart rate formula" value={heart} max={max} />
            <Bar label="RYZN" value={ryzn.total} max={max} blue />
          </div>
          <p className="mt-8 text-[0.9375rem] text-muted-foreground">
            Example. Both are estimates, not lab tested.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CalorieEngine;
