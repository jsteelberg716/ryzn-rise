import { ChevronDown } from 'lucide-react';
import Man from './Man';
import Say from './Say';
import { APP_STORE_URL, PRICES } from '@/lib/site';

/** A poster: he stands in the middle, the two halves of the line beside him. */
const Hero = ({ next }: { next: () => void }) => (
  <section className="panel panel-first hero">
    <div className="panel-in hero-in">
      <Man
        film="man"
        alt="The 3D man from the RYZN app turning around, his muscles lighting up blue one after another"
        width={960}
        height={1280}
        className="hero-man"
      />
      <h1 className="hero-title">
        <span className="hero-left">
          <Say lines={['Log', 'smarter.']} from={2} />
        </span>{' '}
        <span className="hero-right">
          <Say lines={['Lift', 'heavier.']} from={5} />
        </span>
      </h1>
      <p className="show hero-sub text-muted-foreground lg:text-xl">
        The gym log for iPhone.
      </p>
      <div className="show hero-cta">
        <a href={APP_STORE_URL} className="btn btn-blue">
          Get RYZN
        </a>
        <span className="hidden text-[0.9375rem] text-muted-foreground lg:inline">{PRICES.trialDays} days free</span>
      </div>
    </div>
    <button
      type="button"
      onClick={next}
      aria-label="Next section"
      className="absolute bottom-2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 place-items-center text-foreground/80 transition-colors hover:text-foreground lg:grid"
    >
      <ChevronDown size={26} aria-hidden />
    </button>
  </section>
);

export default Hero;
