import LazyFrame from '@/components/LazyFrame';
import Say from './Say';

const MealsSection = () => (
  <section id="meals" className="panel">
    <div className="panel-in grid items-center gap-6 text-center lg:grid-cols-2 lg:gap-20 lg:text-left">
      <LazyFrame
        src="/fuel/index.html"
        title="A meal photo turning into calories and macros"
        className="show lean-left order-last mx-auto h-[46svh] w-full max-w-[420px] lg:order-first lg:h-[min(calc(100svh-7.5rem),900px)]"
      />
      <div>
        <h2 className="h-loud">
          <Say lines={['Snap it.', 'Say it.', "It's logged."]} />
        </h2>
        <p className="show lede mt-4 lg:mt-6">Estimates you can always change.</p>
      </div>
    </div>
  </section>
);

export default MealsSection;
