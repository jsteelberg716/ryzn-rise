import { useEffect, useRef, useState } from 'react';

/** A number that runs to its new value instead of jumping. It starts at zero
 *  when it first comes on screen. */
export function useCount<T extends HTMLElement>(value: number, ms = 900) {
  const ref = useRef<T>(null);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [seen, setSeen] = useState(reduce);
  const [shown, setShown] = useState(reduce ? value : 0);
  const now = useRef(shown);

  useEffect(() => {
    if (seen || !ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.6 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen) return;
    const from = now.current;
    const start = performance.now();
    let id = 0;
    const tick = (t: number) => {
      const p = reduce ? 1 : Math.min(1, Math.max(0, t - start) / ms);
      now.current = Math.round(from + (value - from) * (1 - Math.pow(1 - p, 4)));
      setShown(now.current);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [value, seen, ms, reduce]);

  return { ref, shown, seen };
}
