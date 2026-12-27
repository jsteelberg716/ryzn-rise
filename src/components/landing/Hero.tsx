import { ChevronDown } from 'lucide-react';
import Man from './Man';
import { APP_STORE_URL, PRICES } from '@/lib/site';

const Hero = ({ next }: { next: () => void }) => (
  <section className="panel panel-first">
    <div className="panel-in flex flex-col items-center justify-between gap-4 lg:flex-row lg:gap-10">
      <div className="text-center lg:text-left">
        <h1
          className="show whitespace-nowrap font-bold tracking-[-0.04em]"
          style={{ fontSize: 'clamp(3.25rem, 8vw, 7rem)', lineHeight: 0.98 }}
        >
          Log smarter.
          <br />
          Lift heavier.
        </h1>
        <p className="show mt-5 text-xl text-muted-foreground lg:mt-7">The gym log for iPhone.</p>
        <div className="show mt-6 lg:mt-9">
          <a href={APP_STORE_URL} className="btn btn-blue">
            Get RYZN
          </a>
          <p className="mt-3 text-[0.9375rem] text-muted-foreground">{PRICES.trialDays} days free</p>
        </div>
      </div>
      <Man className="show man h-[clamp(200px,calc(100svh-24.5rem),46svh)] w-auto lg:mr-16 lg:h-[min(84svh,900px)]" />
    </div>
    <button
      type="button"
      onClick={next}
      aria-label="Next section"
      className="absolute bottom-3 left-1/2 hidden h-12 w-12 -translate-x-1/2 place-items-center text-muted-foreground transition-colors hover:text-foreground lg:grid"
    >
      <ChevronDown size={26} aria-hidden />
    </button>
  </section>
);

export default Hero;
