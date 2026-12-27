import { useState } from 'react';
import { Check } from 'lucide-react';
import { APP_STORE_URL, EXERCISE_COUNT, PRICES } from '@/lib/site';

const INCLUDED = [
  `${EXERCISE_COUNT} exercises with clips, steps and tips`,
  'Muscle map that fills in as you train',
  'Meal logging by photo, voice or barcode',
  'Calories from the weight you moved',
  'Ready-made splits, or build your own',
  'Apple Watch app with live heart rate',
  'RYZN Tags',
  'Progress photos and workout cards',
];

const Pricing = () => {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">One price, everything in it.</h2>

          <div role="group" aria-label="Billing" className="mt-8 inline-flex rounded-full bg-secondary p-1">
            {[
              { label: 'Monthly', value: false },
              { label: 'Yearly', value: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={yearly === o.value}
                onClick={() => setYearly(o.value)}
                className={`min-h-[44px] rounded-full px-6 text-[0.9375rem] font-medium transition-colors ${
                  yearly === o.value ? 'bg-[#56565B] text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <p className="mt-8 font-display font-bold tracking-tight" aria-live="polite">
            <span style={{ fontSize: 'clamp(4rem, 9vw, 6.5rem)', lineHeight: 1 }}>
              ${yearly ? PRICES.year : PRICES.month}
            </span>
            <span className="ml-3 text-xl font-medium tracking-normal text-muted-foreground">
              a {yearly ? 'year' : 'month'}
            </span>
          </p>
          <p className="mt-3 min-h-[1.75rem] text-[1.0625rem] text-muted-foreground">
            {yearly
              ? `That is $${PRICES.yearPerMonth} a month. You save ${PRICES.yearSaves}.`
              : `The first ${PRICES.trialDays} days are free.`}
          </p>
          <a href={APP_STORE_URL} className="btn btn-blue mt-7">
            Start your {PRICES.trialDays} free days
          </a>
          <p className="mt-5 max-w-[28rem] text-[0.9375rem] leading-relaxed text-muted-foreground">
            You pay through the App Store in US dollars. Cancel in your iPhone settings before the
            free days end and you pay nothing.
          </p>
        </div>

        <div className="lg:pt-3">
          <ul className="rows">
            {INCLUDED.map((f) => (
              <li key={f} className="flex items-center gap-4 py-4 text-[1.0625rem]">
                <Check size={20} strokeWidth={2.5} className="shrink-0 text-primary" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">University of Arizona students pay less.</span>{' '}
            Confirm your arizona.edu email in the app and it is ${PRICES.studentMonth} a month or $
            {PRICES.studentYear} a year.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
