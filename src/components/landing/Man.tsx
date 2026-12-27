import { useEffect, useRef, useState } from 'react';
import type { Figure, What } from './man/figure';

/** The app's 3D man, drawn live on the page, turning or lifting. A still
 *  picture stands in until he is ready. People who ask for less motion, and
 *  devices without 3D, keep the still. */
const Man = ({ what, alt, className = '' }: { what: What; alt: string; className?: string }) => {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const figure = useRef<Figure | null>(null);
  const want = useRef(what);
  const time = useRef(0);
  const [live, setLive] = useState<What | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = root.current!;
    const c = canvas.current!;
    let off = false;
    let seen = false;
    let raf = 0;
    let last = 0;
    let slow = 0;
    let frames = 0;

    const loop = (now: number) => {
      const gap = last ? now - last : 0;
      last = now;
      /* After a hiccup he goes on where he was. */
      time.current += Math.min(gap, 50) / 1000;
      figure.current!.draw(time.current);
      /* A device that cannot keep up gets fewer pixels, not fewer pictures. */
      if (gap && gap < 200) {
        frames += 1;
        slow += gap > 24 ? 1 : 0;
        if (frames === 45) {
          if (slow > 20) figure.current!.ease();
          frames = slow = 0;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    const measure = () => {
      if (!el.clientWidth || !el.clientHeight || !figure.current) return;
      if (!seen) return figure.current.rest();
      figure.current.resize(el.clientWidth, el.clientHeight);
      figure.current.draw(time.current);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (seen && figure.current && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const near = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        try {
          const { makeFigure } = await import('./man/figure');
          const first = want.current;
          const f = await makeFigure(c, first);
          if (off) return f.dispose();
          figure.current = f;
          if (want.current !== first) await f.show(want.current);
          measure();
          setLive(want.current);
          sync();
        } catch {
          /* No 3D here: the still stays. */
        }
      },
      { rootMargin: '1200px 0px' },
    );
    near.observe(el);
    /* A little before he comes into sight, so he is never caught missing. */
    const view = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        measure();
        sync();
      },
      { rootMargin: '30% 0px' },
    );
    view.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const lost = (e: Event) => {
      e.preventDefault();
      setLive(null);
    };
    const back = () => setLive(want.current);
    c.addEventListener('webglcontextlost', lost);
    c.addEventListener('webglcontextrestored', back);
    document.addEventListener('visibilitychange', sync);
    return () => {
      off = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      view.disconnect();
      ro.disconnect();
      c.removeEventListener('webglcontextlost', lost);
      c.removeEventListener('webglcontextrestored', back);
      document.removeEventListener('visibilitychange', sync);
      figure.current?.dispose();
      figure.current = null;
    };
  }, []);

  useEffect(() => {
    if (want.current === what) return;
    want.current = what;
    figure.current
      ?.show(what)
      .then(() => {
        if (want.current !== what) return;
        time.current = 0;
        setLive(what);
      })
      .catch(() => setLive(null));
  }, [what]);

  return (
    <div ref={root} role="img" aria-label={alt} className={`man ${className}`}>
      <img src={`/man/${what}.webp`} alt="" className={live === what ? 'opacity-0' : ''} />
      <canvas ref={canvas} aria-hidden className={live === what ? '' : 'opacity-0'} />
    </div>
  );
};

export default Man;
