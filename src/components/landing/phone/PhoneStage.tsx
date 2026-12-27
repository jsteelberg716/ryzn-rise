import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Pose, Stage, TagPose } from './stage';

export interface Frame {
  pose: Pose;
  tag?: TagPose;
}
/** Called once the page is there; the answer draws the scene at `t`
 *  milliseconds after the section arrived. `edge` is how far it is from the
 *  phone's display to the left edge of the window, in display pixels. */
export type Script = (root: HTMLElement) => (t: number, edge: number) => Frame;

/* The drawing is taller than its place on the page, so light can spill over. */
const SPILL = 1.4;

/** The real 3D iPhone with a living page on its display. The page is normal
 *  HTML laid onto the glass, so its text stays sharp. `behind` lies in the same
 *  plane but under the phone and not cut off by the display. With a copy of it
 *  inside the page, something can slide in under the frame and show on the glass. */
const PhoneStage = ({
  label,
  tall,
  script,
  still,
  behind,
  className = '',
  children,
}: {
  label: string;
  tall: number;
  script: Script;
  /** The moment shown to people who ask for less motion. */
  still: number;
  behind?: ReactNode;
  className?: string;
  children: ReactNode;
}) => {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'wait' | 'ready' | 'flat'>('wait');

  useEffect(() => {
    const el = root.current!;
    const planes = [...el.querySelectorAll<HTMLElement>('.phone-plane')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const play = script(el);
    let stage: Stage | null = null;
    let off = false;
    let asked = false;
    let seen = false;
    let raf = 0;
    let start = 0;
    let edge = 600;
    let size = { w: 0, h: 0 };

    const paint = (t: number) => {
      const { pose, tag } = play(t, edge);
      if (!stage) return;
      const css = stage.draw(pose, tag);
      planes.forEach((p) => (p.style.transform = css));
    };
    const loop = (now: number) => {
      start ||= now;
      paint(now - start);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      const on = seen && !document.hidden && (!!stage || asked);
      cancelAnimationFrame(raf);
      if (reduce) return paint(still);
      if (on) raf = requestAnimationFrame(loop);
      else if (stage) paint(0);
    };
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight * SPILL;
      if (!w || !h) return;
      const px = (h / SPILL / tall) * (15.403 / 869); // one display pixel, in page pixels
      edge = (el.getBoundingClientRect().left + w / 2) / px;
      if (w === size.w && h === size.h) return;
      size = { w, h };
      stage?.resize(w, h);
      if (!seen || reduce) paint(reduce ? still : 0);
    };

    const load = async () => {
      asked = true;
      try {
        const { makeStage } = await import('./stage');
        const s = await makeStage(canvas.current!, tall * SPILL);
        if (off) return s.dispose();
        stage = s;
        size = { w: 0, h: 0 };
        measure();
        setState('ready');
      } catch {
        /* No 3D on this device: the page alone, in a plain frame. */
        if (!off) setState('flat');
      }
      start = 0;
      sync();
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        load();
      },
      { rootMargin: '1200px 0px' },
    );
    near.observe(el);
    const view = new IntersectionObserver(
      ([e]) => {
        const now = seen ? e.isIntersecting : e.intersectionRatio >= 0.5;
        if (now === seen) return;
        seen = now;
        start = 0; // plays from the beginning on every visit
        sync();
      },
      { threshold: [0, 0.5] },
    );
    view.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', sync);
    return () => {
      off = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      view.disconnect();
      ro.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', sync);
      stage?.dispose();
    };
  }, [script, still, tall]);

  return (
    <div ref={root} role="img" aria-label={label} data-state={state} className={`phone ${className}`}>
      <div aria-hidden="true" className="absolute inset-x-0" style={{ top: `${(1 - SPILL) * 50}%`, height: `${SPILL * 100}%` }}>
        {behind && <div className="phone-plane">{behind}</div>}
        <canvas ref={canvas} className="phone-body" />
        <div className="phone-plane phone-screen">{children}</div>
      </div>
    </div>
  );
};

export default PhoneStage;
