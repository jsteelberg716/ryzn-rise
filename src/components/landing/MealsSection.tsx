import LazyFrame from '@/components/LazyFrame';

const WAYS = [
  { title: 'Take a photo', text: 'RYZN works out what is on the plate and fills in calories and macros.' },
  { title: 'Say the rest', text: 'Tell it what a camera cannot see, like the butter in the pan or the half you left.' },
  { title: 'Scan the barcode', text: 'For anything that comes in a package.' },
  { title: 'Save it', text: 'Meals you eat often go back in with one tap.' },
];

const MealsSection = () => (
  <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
    <LazyFrame
      src="/fuel/index.html"
      title="A meal photo turning into calories and macros"
      className="order-last mx-auto w-full max-w-[420px] lg:order-first"
      style={{ height: 'clamp(640px, 82svh, 760px)' }}
    />
    <div>
      <h2 className="h-section">Take a picture. Speak the details.</h2>
      <dl className="rows mt-8">
        {WAYS.map((w) => (
          <div key={w.title} className="py-5">
            <dt className="font-display text-xl font-semibold">{w.title}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted-foreground">{w.text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[0.9375rem] text-muted-foreground">
        The numbers from a photo are estimates. You can change any of them.
      </p>
    </div>
  </section>
);

export default MealsSection;
