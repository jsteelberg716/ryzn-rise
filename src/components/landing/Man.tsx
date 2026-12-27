import { useEffect, useRef, useState } from 'react';

/* Films with a see-through background, so light and letters can sit behind him.
   Safari needs its own format for that. */
const APPLE = /apple/i.test(navigator.vendor);

/** The app's 3D man, turning or lifting. He only plays while he is on screen; people who ask for
 *  less motion get him still. */
const Man = ({
  film,
  alt,
  width,
  height,
  className = '',
}: {
  film: 'man' | 'back' | `lifts/${string}`;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) => {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // iOS only autoplays when the property itself is set
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return still ? (
    <img src={`/film/${film}.webp`} alt={alt} width={width} height={height} className={className} />
  ) : (
    <video
      ref={ref}
      src={`/film/${film}.${APPLE ? 'mov' : 'webm'}`}
      poster={`/film/${film}.webp`}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload={film === 'man' ? 'auto' : 'metadata'}
      aria-label={alt}
      className={className}
    />
  );
};

export default Man;
