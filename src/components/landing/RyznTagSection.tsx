import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant, staggerContainer } from '@/lib/animations';
import { Nfc, Dumbbell, Repeat } from 'lucide-react';

/// Desktop landing section that mirrors the mobile /scan experience.
/// Replaces the "Your program. Your schedule. Your rules." (WorkoutPrograms)
/// section in the main scroll — surfaces the NFC tap-to-lift flow to
/// desktop visitors who'd otherwise never see it.
///
/// Layout: the iframe spans the FULL container width on desktop,
/// and the explanation column is absolutely positioned on top of
/// its right ~42 % with `backdrop-filter: blur` — so the exiting
/// phone visually slides UNDER the text column (and the liquid-glass
/// blur only reads when there's something behind it). A subtle 1 px
/// left border on the text column gives the "harsh line" Jack asked
/// to keep.
///
/// On mobile, the layout collapses to a vertical stack — the animation
/// stays full-width and the text column drops below it. The
/// backdrop-filter overlay only fires at lg+ breakpoints.

/// Phone-width embed. Letting the scan page reflow into a 375 px iframe
/// squeezed its stage to a sliver on the left of a tall empty box. Instead
/// the page is rendered at its desktop frame (1200x900, pinned by
/// ?fixed=1 so mobile Safari's content-sized iframes can't shift it) and
/// scaled down uniformly to the container width, showing the stage region.
/// Same geometry as desktop, just smaller; nothing reflows or stretches.
const FRAME = { w: 1200, h: 900 };
const CROP = { x: 56, y: 20, w: 584, h: 820 };

const useIsDesktop = () => {
  const [desktop, setDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return desktop;
};

const ScaledScanEmbed = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const fit = () => setScale(host.clientWidth / CROP.w);
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={hostRef} className="relative w-full overflow-hidden" style={{ height: CROP.h * scale }}>
      <iframe
        src="/scan/v1/index.html?embed=1&fixed=1"
        title="RYZN tag scan animation"
        scrolling="no"
        loading="eager"
        tabIndex={-1}
        width={FRAME.w}
        height={FRAME.h}
        className="absolute top-0 left-0 border-0 pointer-events-none"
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

const RyznTagSection = () => {
  const isDesktop = useIsDesktop();
  const beats = [
    {
      icon: Nfc,
      title: 'Tap',
      copy: 'Touch your phone to any RYZN tag on a machine, rack, or bench.',
    },
    {
      icon: Dumbbell,
      title: 'Lift',
      copy: 'The exercise opens instantly. Log sets, hit your weight, send it.',
    },
    {
      icon: Repeat,
      title: 'Repeat',
      copy: 'Tap the next tag for the next lift. No menus. No typing.',
    },
  ];

  return (
    <section id="ryzn-tag" className="relative bg-card pt-16 lg:pt-20 pb-20 lg:pb-28 section-glow section-inset">
      <motion.div
        className="max-w-[1200px] mx-auto px-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.span
          variants={fadeUpVariant}
          className="dmd-concave inline-block px-3 py-1 rounded-full text-xs font-medium tracking-widest uppercase text-primary"
        >
          RYZN TAGS
        </motion.span>
        <motion.h2
          variants={fadeUpVariant}
          className="mt-4 font-bold tracking-tight text-foreground"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15 }}
        >
          Tap the tag. <span className="gradient-text">Open the lift.</span>
        </motion.h2>
        <motion.p
          variants={fadeUpVariant}
          className="mt-4 text-muted-foreground mx-auto max-w-[640px] text-[1.0625rem]"
        >
          A tiny NFC sticker on every machine. Tap it and the right exercise
          opens, sets and weight ready to go.
        </motion.p>
      </motion.div>

      <motion.div
        className="relative max-w-[1200px] mx-auto mt-12 lg:mt-16 px-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {/* Animation iframe — spans the full container width. The
            phone's exit translate(150%) carries it under the absolute
            text column overlay on the right ~42% of this area before
            it disappears past the iframe's right edge. */}
        <motion.div variants={fadeUpVariant} className="w-full">
          {isDesktop ? (
            /* pointer-events: none — the embedded page is a pure
               animation, but as an iframe it swallows wheel/touch
               events, which trapped the page scroll (Lenis never saw
               the gesture). Disabling pointer events lets every scroll
               pass straight through to the page.
               loading=eager: lazy fired the iframe's fetch/parse/layout
               exactly as you scrolled onto the section — a visible hitch.
               svh instead of vh so the mobile URL-bar collapse can't
               resize the iframe (full page relayout) mid-scroll. */
            <iframe
              src="/scan/v1/index.html?embed=1"
              title="RYZN tag scan animation"
              scrolling="no"
              loading="eager"
              tabIndex={-1}
              className="block w-full border-0 pointer-events-none"
              style={{ height: 'clamp(780px, 88svh, 1000px)' }}
            />
          ) : (
            <ScaledScanEmbed />
          )}
        </motion.div>

        {/* Text column — overlays the right portion of the iframe at
            lg+. backdrop-filter blurs whatever sits behind it; nothing
            sits behind it most of the time (just the section bg-card),
            so the "liquid glass" effect is invisible — until the phone
            slides under during its exit animation, at which point the
            phone reads as a soft blurred shape behind the text. The
            1 px left border + faint left-side gradient creates the
            "harsh line" Jack asked to preserve.
            On mobile (< lg) this falls back to a normal stacked
            section below the animation — no overlay, no backdrop blur. */}
        <motion.div
          variants={fadeUpVariant}
          className="
            mt-8 lg:mt-0 lg:absolute lg:top-0 lg:right-6 lg:bottom-0
            lg:w-[42%] lg:max-w-[480px]
            lg:flex lg:flex-col lg:justify-center
            lg:px-10 lg:py-10
            lg:backdrop-blur-lg lg:[backdrop-filter:blur(18px)_saturate(140%)]
            lg:[transform:translateZ(0)]
            space-y-6 lg:space-y-7
          "
        >
          {beats.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="flex gap-4">
              <div className="dmd-concave shrink-0 size-12 rounded-full flex items-center justify-center text-primary">
                <Icon className="size-5" strokeWidth={2.25} />
              </div>
              <div>
                <h3 className="text-foreground font-semibold text-lg">{title}.</h3>
                <p className="text-muted-foreground text-[0.9375rem] mt-1 leading-relaxed">
                  {copy}
                </p>
              </div>
            </div>
          ))}

          <div className="pt-2">
            {/* The standalone /scan demo page is gone — the library is
                now the "see it for yourself" destination. */}
            <a
              href="/exercises"
              className="dmd-convex inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-foreground hover:text-primary transition-colors"
            >
              Browse the exercise library
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default RyznTagSection;
