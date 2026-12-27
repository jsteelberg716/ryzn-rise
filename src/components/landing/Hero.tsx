import PhoneMockup from './PhoneMockup';
import { APP_STORE_URL, PRICES, scrollToId } from '@/lib/site';

const Hero = () => (
  <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-14 px-6 pb-20 pt-32 lg:min-h-[100svh] lg:flex-row lg:justify-between lg:gap-10 lg:pb-16 lg:pt-24">
    <div className="w-full max-w-[640px]">
      <h1
        className="font-bold tracking-[-0.04em]"
        style={{ fontSize: 'clamp(3.25rem, 8vw, 6.75rem)', lineHeight: 0.98 }}
      >
        Log smarter.
        <br />
        Lift heavier.
      </h1>
      <p className="mt-7 max-w-[30rem] text-xl leading-relaxed text-muted-foreground">
        RYZN is a gym log for iPhone. Track your sets, see which muscles you trained, and log a meal
        with a photo.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href={APP_STORE_URL} className="btn btn-blue">
          Get RYZN
        </a>
        <a
          href="#features"
          className="btn btn-grey"
          onClick={(e) => {
            if (scrollToId('features')) e.preventDefault();
          }}
        >
          See how it works
        </a>
      </div>
      <p className="mt-5 text-[0.9375rem] text-muted-foreground">
        {PRICES.trialDays} days free, then ${PRICES.month} a month. Cancel anytime.
      </p>
    </div>

    <div className="phone-float lg:mr-10">
      <PhoneMockup />
    </div>
  </section>
);

export default Hero;
