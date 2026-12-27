import { useEffect, useRef, useState } from 'react';

/** A small animated page inside the page. It loads when you are about a screen
 *  away, so it is ready on arrival and costs nothing before that. It never
 *  takes the pointer: scrolling passes straight through. */
const LazyFrame = ({
  src,
  title,
  className = '',
  style,
}: {
  src: string;
  title: string;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: '900px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return (
    <div ref={box} className={className} style={style}>
      {near && (
        <iframe
          src={src}
          title={title}
          scrolling="no"
          tabIndex={-1}
          className="pointer-events-none block h-full w-full border-0"
        />
      )}
    </div>
  );
};

export default LazyFrame;
