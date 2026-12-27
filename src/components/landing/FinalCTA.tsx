import AppStoreBadge from '@/components/AppStoreBadge';
import { PRICES } from '@/lib/site';

const FinalCTA = () => (
  <section className="mx-auto max-w-[1200px] px-6 py-24 lg:py-32">
    <h2 className="font-bold tracking-[-0.035em]" style={{ fontSize: 'clamp(2.75rem, 7vw, 5.5rem)', lineHeight: 1 }}>
      Log your next workout.
    </h2>
    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
      <AppStoreBadge />
      <p className="text-muted-foreground">
        {PRICES.trialDays} days free, then ${PRICES.month} a month.
      </p>
    </div>
  </section>
);

export default FinalCTA;
