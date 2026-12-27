import { useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 0.95;
/* Quick to answer the wheel, long and soft to land. */
const glide = (t: number) => 1 - Math.pow(1 - t, 4);
/* Less than this hanging over is only empty space at the foot of a section. */
const EDGE = 40;

/** One scroll, one section.
 *
 *  With a mouse or trackpad, a scroll moves the page exactly one section; the
 *  leftover momentum of a trackpad flick is ignored. Phones do the same with
 *  the browser's own snapping (see .panel in index.css). A section taller than
 *  the window scrolls normally until its edge. People who ask for less motion
 *  keep plain scrolling. */
export function useSections() {
  const [current, setCurrent] = useState(0);
  const goRef = useRef<(i: number) => void>(() => {});
  const go = useCallback((i: number) => goRef.current(i), []);

  useEffect(() => {
    const panels = [...document.querySelectorAll<HTMLElement>('.panel')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    let index = 0;
    let moving = 0; // +1 down, -1 up, 0 still
    let timer = 0;

    const top = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
    const nearest = () => {
      const mid = window.innerHeight / 2;
      const i = panels.findIndex((p) => p.getBoundingClientRect().bottom > mid);
      return i < 0 ? panels.length - 1 : i;
    };

    /* Each section plays its entrance when it arrives. */
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { rootMargin: '-30% 0px -30% 0px' },
    );
    panels.forEach((p) => seen.observe(p));

    const onScroll = () => {
      if (!moving) index = nearest();
      setCurrent(moving ? index : nearest());
    };

    const slide = (to: number, dir: number) => {
      moving = dir;
      clearTimeout(timer);
      const done = () => {
        clearTimeout(timer);
        moving = 0;
      };
      /* Ends with the motion, however slow the computer; the clock is only
         there in case the motion gets replaced by another. */
      timer = window.setTimeout(done, DURATION * 3000);
      window.__lenis?.scrollTo(to, { duration: DURATION, easing: glide, force: true, onComplete: done });
    };

    const goTo = (i: number, fromBelow = false) => {
      const next = Math.max(0, Math.min(panels.length - 1, i));
      const el = panels[next];
      const dir = next < index ? -1 : 1;
      index = next;
      setCurrent(next);
      const y = top(el) + (fromBelow ? Math.max(0, el.offsetHeight - window.innerHeight) : 0);
      if (window.__lenis) slide(y, dir);
      else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    };
    goRef.current = goTo;

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const cleanup = () => {
      clearTimeout(timer);
      seen.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    if (reduce || touch) return cleanup;

    /** Distance left inside a section that is taller than the window. */
    const room = (dir: number) => {
      const r = panels[index].getBoundingClientRect();
      return dir > 0 ? r.bottom - window.innerHeight : -r.top;
    };

    const step = (dir: number) => {
      const i = index + dir;
      if (i >= 0 && i < panels.length) goTo(i, dir < 0);
    };

    const elsewhere = (t: EventTarget | null) =>
      t instanceof Element && !!t.closest('[data-lenis-prevent], dialog[open]');

    /* A flick keeps sending ever smaller wheel events for a second. Only a
       pause, a push that grows again, or the even clicks of a mouse wheel
       count as a new scroll. */
    let last = 0;
    let before = { at: -9999, move: 0 };
    let recent: number[] = [];
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || elsewhere(e.target)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const size = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 800 : 1);
      if (!size) return;
      const dir = Math.sign(e.deltaY);
      const gap = e.timeStamp - last;
      last = e.timeStamp;
      if (gap > 140 || (recent.length && Math.sign(recent[0]) !== dir)) recent = [];
      const avg = recent.reduce((a, b) => a + Math.abs(b), 0) / (recent.length || 1);
      const clicks = recent.length > 2 && size >= 50 && recent.every((r) => Math.abs(r) === size);
      /* A stutter can break a flick in two; its weaker second half still belongs to it. */
      const { at, move } = before;
      const tail = e.timeStamp - at < 400 && Math.sign(move) === dir && size < Math.abs(move);
      before = { at: e.timeStamp, move: dir * size };
      const fresh = (!recent.length && !tail) || (recent.length > 0 && size > avg * 1.6 + 6) || clicks;
      recent = [dir * size, ...recent].slice(0, 5);

      if (moving && moving === dir) return;
      if (!moving && room(dir) > EDGE) {
        const lenis = window.__lenis;
        const by = Math.min(size, room(dir));
        lenis?.scrollTo(window.scrollY + dir * by, { immediate: true, force: true });
        return;
      }
      if (fresh) step(dir);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || elsewhere(e.target)) return;
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable]')) return;
      if (e.key === ' ' && t.closest('button, a, summary')) return;
      const dir =
        e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)
          ? 1
          : e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === ' '
            ? -1
            : 0;
      if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(panels.length - 1);
      else if (!dir) return;
      else if (!moving && room(dir) > EDGE)
        window.__lenis?.scrollTo(window.scrollY + dir * Math.min(room(dir), window.innerHeight * 0.8));
      else if (moving !== dir) step(dir);
      e.preventDefault();
    };

    /* Tabbing to a link in another section brings that whole section in. */
    const onFocus = (e: FocusEvent) => {
      const i = panels.findIndex((p) => p.contains(e.target as Node));
      if (i >= 0 && i !== index && (e.target as Element).matches(':focus-visible')) goTo(i);
    };

    let sizing = 0;
    const onResize = () => {
      cancelAnimationFrame(sizing);
      const keep = index;
      sizing = requestAnimationFrame(() => {
        if (panels[keep].offsetHeight <= window.innerHeight + EDGE)
          window.__lenis?.scrollTo(top(panels[keep]), { immediate: true, force: true });
      });
    };

    window.addEventListener('wheel', onWheel, { capture: true, passive: false });
    window.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocus);
    window.addEventListener('resize', onResize);
    return () => {
      cleanup();
      cancelAnimationFrame(sizing);
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { current, go };
}
