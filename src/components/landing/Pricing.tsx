import { useState } from 'react';
import Say from './Say';
import { useCount } from '@/lib/useCount';
import { APP_STORE_URL, PRICES } from '@/lib/site';

const Pricing = () => {
  const [yearly, setYearly] = useState(false);
  const { ref, shown } = useCount<HTMLParagraphElement>(yearly ? PRICES.year : PRICES.month, 700);
  return (
    <section id="pricing" className="panel">
      <div className="panel-in text-center">
        <h2 className="h-section">
          <Say lines={['One price. Everything in it.']} />
        </h2>

        <div className="show">
          <div role="group" aria-label="Billing" className="mt-6 inline-flex rounded-full bg-secondary p-1">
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

          <p ref={ref} className="price font-display font-bold tabular-nums">
            <span aria-hidden>${shown}</span>
            <span className="sr-only" aria-live="polite">
              ${yearly ? PRICES.year : PRICES.month} a {yearly ? 'year' : 'month'}
            </span>
          </p>
          <p className="min-h-[1.75rem] text-xl text-muted-foreground">
            {yearly
              ? `A year. That is $${PRICES.yearPerMonth} a month.`
              : `A month. First ${PRICES.trialDays} days free.`}
          </p>
        </div>
        <div className="show">
          <a href={APP_STORE_URL} className="btn btn-blue mt-6">
            Start free
          </a>
          <p className="mt-8 text-[0.9375rem] text-muted-foreground">
            University of Arizona students: ${PRICES.studentMonth} a month or ${PRICES.studentYear} a year.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
