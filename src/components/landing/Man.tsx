import { useState } from 'react';

/** The app's turning 3D man. People who ask for less motion get him still. */
const Man = ({ className = '' }: { className?: string }) => {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const alt = 'The 3D man from the RYZN app, turning around';
  return still ? (
    <img src="/man.webp" alt={alt} width={560} height={960} className={`clip ${className}`} />
  ) : (
    <video
      src="/man.mp4"
      poster="/man.webp"
      width={560}
      height={960}
      muted
      loop
      autoPlay
      playsInline
      aria-label={alt}
      className={`clip ${className}`}
    />
  );
};

export default Man;
