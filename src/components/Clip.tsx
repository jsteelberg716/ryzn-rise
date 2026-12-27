import { useEffect, useRef, useState } from 'react';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** An exercise clip.
 *
 *  Shows its still picture first and only fetches the film once it is on
 *  screen, so a page of 238 costs about as much as the few you look at. People
 *  who ask for less motion keep the still, unless a play button says otherwise
 *  (paused={false}). */
const Clip = ({
  slug,
  alt = '',
  small = false,
  eager = false,
  paused,
  className = '',
}: {
  slug: string;
  alt?: string;
  /** Use the small still (gallery tiles). */
  small?: boolean;
  /** Above the fold: fetch the still right away. */
  eager?: boolean;
  paused?: boolean;
  className?: string;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [still] = useState(() => typeof window !== 'undefined' && reducedMotion());
  const show = near && !(still && paused !== false);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), {
      rootMargin: '80px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => setPlaying(false), [slug, show]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true; // iOS only autoplays when the property itself is set
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, slug, show]);

  return (
    <div ref={box} className={`clip relative aspect-video overflow-hidden ${className}`}>
      <img
        src={`/clips/${slug}${small ? '-s' : ''}.webp`}
        alt={alt}
        width={small ? 480 : 960}
        height={small ? 270 : 540}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 h-full w-full object-contain"
      />
      {show && (
        <video
          key={slug}
          ref={video}
          src={`/clips/${slug}.mp4`}
          muted
          loop
          playsInline
          autoPlay={!paused}
          preload="auto"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-contain ${playing ? '' : 'opacity-0'}`}
        />
      )}
    </div>
  );
};

export default Clip;
