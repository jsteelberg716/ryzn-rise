import Say from './Say';
import PhoneStage, { type Script } from './phone/PhoneStage';
import { StatusBar, TabBar } from './phone/AppBits';
import { both, mix, out, span, spring } from './phone/time';

/* One tap, from start to finish, in milliseconds. */
const SHEET = 1500;
const LIFT = 2600; // the phone goes to the tag
const TOUCH = 3500;
const OPEN = 4700; // Apple's sheet leaves, the exercise is there
const SET = 7300; // Done
const AGAIN = 10200;
const LOOP = AGAIN + 900;

const TAG = { y: 8.5, z: -3.1 };

const script: Script = (root) => {
  const one = (s: string) => root.querySelector<HTMLElement>(s)!;
  const sheet = one('.nfc');
  const dim = one('.nfc-dim');
  const waves = one('.nfc-waves');
  const glyph = one('.nfc-phone');
  const check = root.querySelector<SVGPathElement>('.nfc-check')!;
  const ring = root.querySelector<SVGCircleElement>('.nfc-ring')!;
  const says = one('.nfc-says');
  const blank = one('.blank-page');
  const scan = one('.blank-scan');
  const lift = one('.lift-page');
  const bar = one('.lift-bar i');
  const button = one('.lift-done');
  const count = one('.lift-count');
  const set = one('.lift-set');
  const write = (el: HTMLElement, text: string) => {
    if (el.textContent !== text) el.textContent = text;
  };

  return (time) => {
    /* Everything after the first round starts where the phone already is. */
    const first = time < LOOP;
    const t = first ? time : ((time - LOOP) % (LOOP - 700)) + 700;
    const come = first ? out(span(t, 0, 1300)) : 1;

    const tap = Math.sin(Math.PI * span(t, SHEET - 260, SHEET + 60));
    scan.style.transform = `scale(${1 - tap * 0.05})`;
    scan.style.filter = `brightness(${1 + tap * 0.7})`;
    const up = spring(span(t, SHEET, SHEET + 550));
    const down = both(span(t, OPEN, OPEN + 380));
    const y = t < SHEET ? 1 : 1 - up + down;
    sheet.style.transform = `translateY(${(y * 112).toFixed(2)}%)`;
    dim.style.opacity = String(span(t, SHEET, SHEET + 350) * (1 - down) * 0.3);

    const found = span(t, TOUCH + 80, TOUCH + 480);
    const pulse = (t % 1500) / 1500;
    waves.style.opacity = String((1 - span(t, TOUCH, TOUCH + 120)) * (0.35 + 0.65 * Math.sin(Math.PI * pulse)));
    glyph.style.opacity = String(1 - span(t, TOUCH, TOUCH + 160));
    glyph.style.transform = `translate(-50%, -50%) scale(${1 - 0.25 * span(t, TOUCH, TOUCH + 160)})`;
    check.style.strokeDashoffset = String(1 - out(found));
    check.style.opacity = found > 0 ? '1' : '0';
    ring.style.strokeDashoffset = String(1 - out(span(t, TOUCH, TOUCH + 420)));
    write(says, t < TOUCH ? 'Tap the next RYZN logo' : 'Tag detected');

    const page = out(span(t, OPEN + 120, OPEN + 700));
    const leave = span(t, AGAIN, AGAIN + 220);
    blank.style.opacity = String(1 - span(t, OPEN + 60, OPEN + 180) * (1 - span(t, AGAIN + 220, AGAIN + 480)));
    lift.style.opacity = String(Math.min(1, page * 2) * (1 - leave));
    lift.style.transform = `translateY(${mix(60, 0, page)}px)`;

    const press = Math.sin(Math.PI * span(t, SET - 160, SET + 160));
    button.style.transform = `scale(${1 - press * 0.05})`;
    button.style.filter = `brightness(${1 - press * 0.2})`;
    const did = t >= SET && t < LOOP;
    bar.style.transform = `scaleX(${out(span(t, SET, SET + 500))})`;
    write(count, did ? '1 of 4 sets' : '0 of 4 sets');
    write(set, did ? 'Set 2 of 4' : 'Set 1 of 4');

    /* To the tag, a short stay, then back to you. */
    const go = both(span(t, LIFT, TOUCH));
    const home = both(span(t, OPEN - 200, OPEN + 900));
    const near = go * (1 - home);
    const face = home * (1 - both(span(t, AGAIN - 100, LOOP - 50)));
    const knock = Math.sin(Math.PI * span(t, TOUCH - 40, TOUCH + 260));
    const sway = Math.sin(time / 2700);
    const rings = [0, 220, 440].map((late) => span(t, TOUCH + late, TOUCH + late + 1200));

    return {
      pose: {
        x: mix(3.5, 0, come),
        y: mix(-9, mix(mix(-3, 0.5, near), -2.7, face), come),
        z: mix(-5, mix(mix(0, -0.9, near), 0.4, face), come),
        rx: mix(-30, mix(mix(-7, -15, near), 2, face), come) - knock * 1.6,
        ry: mix(78, mix(mix(-24, -13, near), -14, face), come) + sway * 2.5 * (1 - near),
        rz: mix(8, mix(mix(2.5, 0, near), 1, face), come),
      },
      tag: { ...TAG, glow: Math.sin(time / 900), size: first ? spring(span(t, 350, 950)) : 1, rings },
    };
  };
};

/** Apple's own "Ready to Scan" sheet, the one iOS puts up when RYZN reads a tag. */
const ScanSheet = () => (
  <>
    <div className="nfc-dim" />
    <div className="nfc">
      <p className="nfc-title">Ready to Scan</p>
      <div className="nfc-art">
        <svg viewBox="0 0 120 120" width="132" height="132" fill="none">
          <circle cx="60" cy="60" r="56" stroke="#0a84ff" strokeWidth="4.500" opacity=".95" />
          <circle className="nfc-ring" cx="60" cy="60" r="56" stroke="#5eb1ff" strokeWidth="4.500" pathLength="1" strokeDasharray="1" transform="rotate(-90 60 60)" />
          <path className="nfc-check" d="M38 62l15 16 29-36" stroke="#0a84ff" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" />
        </svg>
        <div className="nfc-phone">
          <svg viewBox="0 0 34 62" width="37" height="67" fill="none">
            <rect x="1.700" y="1.700" width="30.600" height="58.600" rx="7" stroke="#0a84ff" strokeWidth="3.400" />
            <path d="M12.500 6.500h9" stroke="#0a84ff" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <svg className="nfc-waves" viewBox="0 0 40 16" width="44" height="18" fill="none" stroke="#0a84ff" strokeWidth="3" strokeLinecap="round">
            <path d="M12 14.500c4.500-3.600 11.500-3.600 16 0M6.500 8c8-6.300 19-6.300 27 0" />
          </svg>
        </div>
      </div>
      <p className="nfc-says">Tap the next RYZN logo</p>
      <p className="nfc-cancel">Cancel</p>
    </div>
  </>
);

const RyznTagSection = () => (
  <section id="ryzn-tag" className="panel">
    <div className="panel-in grid items-center gap-6 text-center lg:grid-cols-2 lg:gap-20 lg:text-left">
      <div>
        <h2 className="h-loud">
          <Say lines={['Tap the machine.', 'Start the lift.']} />
        </h2>
        <p className="show lede mt-4 lg:mt-6">Your last weights are already in.</p>
      </div>
      <PhoneStage
        label="An iPhone taps a small round RYZN Tag, and the exercise opens with your last weight"
        tall={22.6}
        script={script}
        still={SET - 600}
        className="mx-auto h-[60svh] w-full lg:h-[min(calc(100svh-5rem),940px)]"
      >
        <div className="app">
          {/* Nothing is loaded yet: the app's empty workout. The tag brings the lift. */}
          <div className="blank-page">
            <p className="blank-title">Empty workout</p>
            <p className="blank-note">Add exercises as you go.</p>
            <p className="blank-button">Add an exercise</p>
            <p className="blank-button">Take a picture of a machine</p>
            <p className="blank-button blank-scan">Scan a RyznScan tag</p>
          </div>
          <div className="lift-page">
            <p className="lift-clock">0:12</p>
            <img className="lift-man" src="/phone/bench-press.webp" alt="" draggable={false} />
            <p className="lift-name">Barbell Bench Press</p>
            <p className="lift-muscle">Chest</p>
            <div className="lift-bar"><b><i /></b><b /><b /><b /></div>
            <p className="lift-count">0 of 4 sets</p>
            <div className="lift-row"><b className="lift-set">Set 1 of 4</b><span>Last time 130 lb</span></div>
            <p className="lift-weight"><b>130</b>lb<b>8</b>reps</p>
            <p className="lift-done">Done</p>
            <div className="lift-next"><span>1 of 1</span><span>Next</span></div>
          </div>
          <StatusBar />
          <TabBar on="Workout" />
          <ScanSheet />
        </div>
      </PhoneStage>
    </div>
  </section>
);

export default RyznTagSection;
