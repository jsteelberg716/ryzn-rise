import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import LazyFrame from '@/components/LazyFrame';

/* Phones get the animation page drawn at its desktop size and scaled down as
   one picture, so nothing inside it reflows. ?fixed=1 pins it for Safari. */
const FRAME = { w: 1200, h: 900 };
const CROP = { x: 56, y: 20, w: 584, h: 820 };

const useIsDesktop = () => {
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return desktop;
};

const ScaledScan = () => {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / CROP.w);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={host}
      className="relative mx-auto w-full max-w-[560px] overflow-hidden"
      style={{ height: CROP.h * scale }}
    >
      <LazyFrame
        src="/scan/v1/index.html?embed=1&fixed=1"
        title="A phone tapping a RYZN Tag on a machine"
        className="absolute left-0 top-0"
        style={{
          width: FRAME.w,
          height: FRAME.h,
          transform: `translate(${-CROP.x * scale}px, ${-CROP.y * scale}px) scale(${scale})`,
          transformOrigin: 'top left',
        }}
      />
    </div>
  );
};

const STEPS = [
  { title: 'Tap', text: 'Hold your phone to the RYZN Tag on the machine.' },
  { title: 'Lift', text: 'The exercise opens with your last weights already in. Log your sets.' },
  { title: 'Repeat', text: 'Tap the next machine to add the next exercise.' },
];

const RyznTagSection = () => {
  const desktop = useIsDesktop();
  return (
    <section id="ryzn-tag" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <h2 className="h-section">Tap the tag. Open the lift.</h2>
        <p className="lede mt-5 max-w-[36rem]">
          A RYZN Tag is a small sticker on a gym machine. Without the app, the same tap opens a free
          guide to that machine.
        </p>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1200px] px-6">
        {desktop ? (
          <LazyFrame
            src="/scan/v1/index.html?embed=1"
            title="A phone tapping a RYZN Tag on a machine"
            className="w-full"
            style={{ height: 'clamp(780px, 88svh, 960px)' }}
          />
        ) : (
          <ScaledScan />
        )}

        {/* On wide screens the phone slides away underneath this column. */}
        <div className="mt-8 bg-background lg:absolute lg:bottom-0 lg:right-6 lg:top-0 lg:mt-0 lg:flex lg:w-[40%] lg:flex-col lg:justify-center lg:pl-12">
          <ol className="rows">
            {STEPS.map((s) => (
              <li key={s.title} className="py-6">
                <h3 className="text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-2">
            <Link to="/exercises" className="text-link text-[1.0625rem]">
              See the guides a tag opens
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default RyznTagSection;
