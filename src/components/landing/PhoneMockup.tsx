import { useEffect, useRef, useState } from 'react';
import RyznWordLogo from '@/components/RyznWordLogo';
import {
  COLOR_NONE,
  DEFAULT_MAPPING,
  FRONT_VIEWBOX,
  MUSCLE_PATHS,
  pathRegion,
} from '@/components/equipment/EquipmentMuscleMap';
import { NEW_APP_OUT } from '@/lib/release';

const NAMES: Record<string, string> = {
  'front-delts': 'Shoulders',
  chest: 'Chest',
  biceps: 'Biceps',
  forearms: 'Forearms',
  abs: 'Abs',
  obliques: 'Obliques',
  quads: 'Quads',
};
const ORDER = Object.keys(NAMES);
const musclesOf = (path: (typeof MUSCLE_PATHS)[number]) =>
  (DEFAULT_MAPPING.front[pathRegion(path)] ?? []).filter((m) => m in NAMES);

/** The phone in the hero. It lights one muscle after another by itself; point
 *  at one and it stays on that, with its name. */
const PhoneMockup = () => {
  const [step, setStep] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hovered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setStep((s) => (s + 1) % ORDER.length), 1600);
    return () => clearInterval(t);
  }, [hovered]);

  const lit = hovered ?? ORDER[step];

  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setTilt({
      x: -((e.clientY - r.top) / r.height - 0.5) * 12,
      y: ((e.clientX - r.left) / r.width - 0.5) * 16,
    });
  };

  return (
    <div
      ref={ref}
      style={{ perspective: 1100 }}
      onPointerMove={lean}
      onPointerLeave={() => {
        setTilt({ x: 0, y: 0 });
        setHovered(null);
      }}
      role="img"
      aria-label="The RYZN app showing a body with the trained muscles in blue"
    >
      <div
        className="w-[300px] rounded-[48px] bg-[#48484C] p-[2px] transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          boxShadow: '0 40px 80px -24px rgba(0,0,0,0.55)',
        }}
      >
        <div className="rounded-[46px] bg-black p-[9px]">
          <div
            className="relative flex w-full flex-col items-center overflow-hidden rounded-[37px] bg-background"
            style={{ aspectRatio: '9/19.5' }}
          >
            <div className="absolute left-1/2 top-2.5 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" />
            <div className="pt-20">
              <RyznWordLogo height={34} />
            </div>

            {NEW_APP_OUT ? (
              <video
                src="/man.mp4"
                poster="/man.webp"
                muted
                loop
                autoPlay
                playsInline
                className="mt-4 h-[74%] w-full object-contain"
              />
            ) : (
              <>
                <svg viewBox={FRONT_VIEWBOX} className="mt-10 w-[68%]" aria-hidden>
                  {MUSCLE_PATHS.map((m) => {
                    const muscles = musclesOf(m);
                    return (
                      <path
                        key={m.id}
                        d={m.d}
                        style={{
                          fill: muscles.includes(lit) ? 'hsl(var(--primary-text))' : COLOR_NONE,
                          transition: 'fill 0.5s ease',
                        }}
                        onPointerEnter={() => muscles[0] && setHovered(muscles[0])}
                      />
                    );
                  })}
                </svg>
                <p className="mt-10 font-display text-xl font-semibold" aria-hidden>
                  {NAMES[lit]}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
