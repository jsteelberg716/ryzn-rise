import { useEffect, useRef, useState } from 'react';
import LazyFrame from '@/components/LazyFrame';
import Say from './Say';

/* The animation page is drawn at one size and scaled down as one picture, so
   nothing inside it reflows. ?fixed=1 pins it for Safari. */
const FRAME = { w: 1200, h: 900 };
const CROP = { x: 56, y: 20, w: 584, h: 820 };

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
      className="show lean-right scan relative mx-auto overflow-hidden"
      style={{ aspectRatio: `${CROP.w} / ${CROP.h}` }}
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

const RyznTagSection = () => (
  <section id="ryzn-tag" className="panel">
    <div className="panel-in grid items-center gap-6 text-center lg:grid-cols-2 lg:gap-20 lg:text-left">
      <div>
        <h2 className="h-loud">
          <Say lines={['Tap the machine.', 'Start the lift.']} />
        </h2>
        <p className="show lede mt-4 lg:mt-6">Your last weights are already in.</p>
      </div>
      <ScaledScan />
    </div>
  </section>
);

export default RyznTagSection;
