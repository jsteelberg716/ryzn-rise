import Say from './Say';
import PhoneStage, { type Script } from './phone/PhoneStage';
import { StatusBar, TabBar } from './phone/AppBits';
import { DISHES, PLATE_PX, type Food } from './phone/foods';
import { both, clamp, into, mix, out, span, spring } from './phone/time';

/* Four meals, one after another. */
const MEALS = [
  { img: '/food/dish-cutout-v2.webp', dish: DISHES.bowl, cal: 680, p: 59, c: 47, f: 28 },
  { img: '/phone/steak-plate.webp', dish: DISHES.steak, cal: 690, p: 54, c: 34, f: 38 },
  { img: '/phone/fruit-bowl.webp', dish: DISHES.fruit, cal: 430, p: 24, c: 60, f: 11 },
  { img: '/phone/tuna-bowl.webp', dish: DISHES.tuna, cal: 640, p: 48, c: 54, f: 23 },
];
const DAY = MEALS.reduce(
  (all, m) => [...all, all[all.length - 1].map((v, i) => v + [m.cal, m.p, m.c, m.f][i])],
  [[0, 0, 0, 0]],
);
const FIRST = 1500; // the phone settles, then a second of nothing
const EACH = 5900;
const REST = 1600; // the full day stays up, then counts back to zero
const LOOP = MEALS.length * EACH + REST;
const PLATE = { x: 201, y: 452, size: 300 };
const TOTAL = { x: 186, y: 107 }; // the big number, where everything flies to

/* After the plate has landed: the scan, then every food on its own, then the
   empty plate. In milliseconds. */
const SCANNED = 2400;
const FLY = 2650;
const NEXT = 120;
const FLIGHT = 640;
const MOST = Math.max(...MEALS.map((m) => m.dish.foods.length));

const script: Script = (root) => {
  const all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)];
  const one = (s: string) => root.querySelector<HTMLElement>(s)!;
  /* Two of the same: one on the page, one on the display. They always move
     together, so it looks like one plate going under the phone's frame. */
  const plates = all('.plate');
  const pics = all('.plate img') as HTMLImageElement[];
  const inside = plates[plates.length - 1];
  const empty = one('.plate-empty');
  const foods = all('.plate-food').reverse(); // the first to fly lies on top
  const size = PLATE.size / PLATE_PX;
  const cut = (el: HTMLElement, d: (typeof MEALS)[number]['dish'], [x, y, w, h, sx, sy]: Food) => {
    el.style.cssText = `display:block;left:${x * size}px;top:${y * size}px;width:${w * size}px;height:${h * size}px;background:url(${d.sheet}) ${-sx * size}px ${-sy * size}px / ${d.w * size}px ${d.h * size}px no-repeat;opacity:0`;
  };
  const ready = new Set<string>();
  const nums = all('[data-n]');
  const total = one('.fuel-total');
  const frame = one('.fuel-frame');
  const status = one('.fuel-status');
  const apple = one('.fuel-apple');
  const camera = one('.fuel-camera');
  const check = one('.fuel-check');
  let now = -1;

  return (t, edge) => {
    /* The phone turns in, and gives a little when a plate lands. */
    const come = out(span(t, 0, 1200));
    const s = Math.max(0, t - FIRST);
    const at = s % LOOP;
    const i = Math.min(MEALS.length - 1, Math.floor(at / EACH));
    const slideAt = at - i * EACH; // the plate is on its way
    const k = slideAt - 500; // everything after that
    const day = at >= MEALS.length * EACH;
    const started = t >= FIRST;
    const land = started && !day ? Math.sin(Math.PI * span(k, 700, 1500)) : 0;

    if (i !== now && !day) {
      now = i;
      pics.forEach((p) => (p.src = MEALS[i].img));
      const d = MEALS[i].dish;
      cut(empty, d, [0, 0, PLATE_PX, PLATE_PX, 0, 0]);
      foods.forEach((f, j) => (d.foods[j] ? cut(f, d, d.foods[j]) : (f.style.display = 'none')));
      /* This picture and the next one, so nothing blinks. */
      [MEALS[i], MEALS[(i + 1) % MEALS.length]].forEach((m) =>
        [m.img, m.dish.sheet].forEach((src) => {
          if (ready.has(src)) return;
          ready.add(src);
          const im = new Image();
          im.src = src;
          im.decode?.().catch(() => {});
        }),
      );
    }

    /* In from the edge of the window, spinning, under the frame and onto the display. */
    const slide = 1 - Math.pow(1 - span(slideAt, 0, 1850), 3);
    const dish = MEALS[i].dish;
    const last = FLY + (dish.foods.length - 1) * NEXT + FLIGHT;
    const gone = into(span(k, last - 160, last + 440)); // the empty plate goes last
    const eaten = started && !day && k >= FLY;
    const x = mix(-edge - PLATE.size, 0, slide) + mix(0, TOTAL.x - PLATE.x, gone);
    const y = mix(0, TOTAL.y - PLATE.y, gone);
    const css = `translate(${(PLATE.x + x).toFixed(1)}px, ${(PLATE.y + y).toFixed(1)}px) translate(-50%, -50%) scale(${mix(1, 0.05, gone).toFixed(3)})`;
    const show = started && !day && gone < 1 ? clamp((1 - gone) * 6) : 0;
    const spin = `rotate(${mix(-540, 0, slide).toFixed(1)}deg)`;
    plates.forEach((p, j) => {
      p.style.transform = css;
      p.style.opacity = String(p === inside || slide < 1 ? show : 0);
      pics[j].style.transform = spin;
      pics[j].style.opacity = eaten ? '0' : '1';
    });
    inside.style.zIndex = eaten ? '6' : '';
    empty.style.opacity = eaten ? '1' : '0';
    empty.style.transform = `rotate(${(gone * 260).toFixed(1)}deg)`;

    /* One after another the foods lift off, then get sucked into the number. */
    let landed = 0;
    let bump = Math.sin(Math.PI * span(k, last + 340, last + 640)) * 0.12;
    dish.foods.forEach(([fx, fy, fw, fh], j) => {
      const from = FLY + j * NEXT;
      const q = span(k, from, from + FLIGHT);
      const lift = Math.sin(Math.PI * span(q, 0, 0.5)) * 0.14;
      const pull = Math.pow(span(q, 0.16, 1), 2.7);
      const dx = TOTAL.x - (PLATE.x - PLATE.size / 2) - (fx + fw / 2) * size;
      const dy = TOTAL.y - (PLATE.y - PLATE.size / 2) - (fy + fh / 2) * size;
      const bend = Math.sin(Math.PI * pull) * (j % 2 ? 26 : -26);
      const long = Math.sin(Math.PI * pull) * 0.3;
      const s = mix(1 + lift, 0.06, Math.pow(pull, 0.8));
      const f = foods[j].style;
      f.transform = `translate(${(dx * pull + bend).toFixed(1)}px, ${(dy * pull - lift * 60).toFixed(1)}px) rotate(${((j % 2 ? 1 : -1) * pull * 70).toFixed(1)}deg) scale(${(s * (1 - long * 0.6)).toFixed(3)}, ${(s * (1 + long)).toFixed(3)})`;
      f.opacity = String(eaten ? clamp((1 - q) * 12) : 0);
      landed += out(span(k, from + FLIGHT - 60, from + FLIGHT + 260)) / dish.foods.length;
      bump += Math.sin(Math.PI * span(k, from + FLIGHT - 60, from + FLIGHT + 140)) * 0.05;
    });

    const snap = span(k, 1150, 1500);
    frame.style.opacity = String(started && !day ? snap * (1 - span(k, SCANNED, SCANNED + 250)) : 0);
    frame.style.transform = `scale(${mix(1.16, 1, out(snap))})`;

    const scan = started && !day ? span(k, 1350, 1550) * (1 - span(k, SCANNED - 150, SCANNED + 50)) : 0;
    status.style.opacity = String(scan);
    apple.style.backgroundPositionY = `${((Math.floor(Math.max(0, k - 1350) / 40) % 99) / 98) * 100}%`;

    const add = day || !started ? 0 : landed;
    const back = day ? 1 - both(span(at - MEALS.length * EACH, 800, REST - 100)) : 1;
    nums.forEach((n, j) => {
      const v = day ? DAY[MEALS.length][j] * back : mix(DAY[i][j], DAY[i + 1][j], add);
      const text = Math.round(v).toLocaleString('en-US');
      if (n.textContent !== text) n.textContent = text;
    });
    total.style.transform = `scale(${started && !day ? 1 + bump : 1})`;

    const done = started && !day ? span(k, SCANNED, SCANNED + 280) * (1 - span(k, last + 400, last + 650)) : 0;
    camera.style.opacity = String(1 - done);
    check.style.opacity = String(done);
    check.style.transform = `scale(${mix(0.7, 1, spring(done))})`;

    const sway = Math.sin(t / 2600);
    return {
      pose: {
        x: mix(-3, 0, come),
        y: mix(-1.2, 0, come),
        ry: mix(-64, 17, come) + sway * 2.5 - land * 5,
        rx: mix(10, 3, come) + Math.cos(t / 3100) * 1 - land * 1.5,
        rz: mix(-5, -1.2, come),
        z: mix(-6, 0, come) - land * 0.35,
      },
    };
  };
};

const Plate = ({ whole = false }: { whole?: boolean }) => (
  <div className="plate" style={{ width: PLATE.size, height: PLATE.size }}>
    <i />
    <img src={MEALS[0].img} alt="" draggable={false} />
    {whole && (
      <>
        <div className="plate-empty" />
        {Array.from({ length: MOST }, (_, j) => (
          <div key={j} className="plate-food" />
        )).reverse()}
      </>
    )}
  </div>
);

const Macro = ({ name, className }: { name: string; className: string }) => (
  <div className={className}>
    <b>
      <span data-n>0</span>
      <i>g</i>
    </b>
    {name}
  </div>
);

const MealsSection = () => (
  <section id="meals" className="panel">
    <div className="panel-in grid items-center gap-6 text-center lg:grid-cols-2 lg:gap-20 lg:text-left">
      <PhoneStage
        label="A plate slides onto an iPhone running RYZN and turns into calories and macros"
        tall={17.4}
        script={script}
        still={FIRST + EACH + 500 + FLY - 60}
        behind={<Plate />}
        className="order-last mx-auto h-[52svh] w-full lg:order-first lg:h-[min(calc(100svh-6.5rem),900px)]"
      >
        <div className="app fuel">
          <img className="fuel-table" src="/food/table-empty.webp" alt="" draggable={false} />
          <Plate whole />
          <StatusBar />
          <div className="fuel-card">
            <span className="fuel-water">
              <svg viewBox="0 0 10 14" width="9" height="13" fill="currentColor">
                <path d="M5 0C7 3.200 10 6 10 9a5 5 0 0 1-10 0c0-3 3-5.800 5-9z" />
              </svg>
              0.5L
            </span>
            <div className="fuel-total">
              <b data-n>0</b>
              <span>
                cal
                <small>today</small>
              </span>
            </div>
            <svg className="fuel-more" viewBox="0 0 14 9" width="13" height="8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m1.500 1.500 5.500 5.500 5.500-5.500" />
            </svg>
            <div className="fuel-macros">
              <Macro name="Protein" className="p" />
              <Macro name="Carbs" className="c" />
              <Macro name="Fat" className="f" />
            </div>
          </div>
          <div className="fuel-frame">
            <i /><i /><i /><i />
          </div>
          <div className="fuel-status">
            <div className="fuel-apple" />
            Working out your macros
          </div>
          <div className="fuel-buttons">
            <span>
              <i>
                <svg viewBox="0 0 24 20" width="25" height="21" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round">
                  <path d="M8 3h14M8 10h14M8 17h14M2 3h.1M2 10h.1M2 17h.1" />
                </svg>
              </i>
              Today
            </span>
            <span className="fuel-shutter">
              <i className="fuel-camera">
                <svg viewBox="0 0 40 32" width="40" height="32" fill="currentColor">
                  <path fillRule="evenodd" d="M14.500 0h11c1.200 0 2.300.6 3 1.600L30.400 4H35a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h4.600l1.900-2.400c.7-1 1.800-1.600 3-1.600zM20 9a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zm0 3.500a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" />
                </svg>
              </i>
              <i className="fuel-check">
                <svg viewBox="0 0 32 32" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3.400" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m7 17.500 6.500 7L25.500 7.500" />
                </svg>
              </i>
            </span>
            <span>
              <i>
                <svg viewBox="0 0 28 20" width="27" height="20" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round">
                  <rect x="1.200" y="1.200" width="25.600" height="17.600" rx="3.500" />
                  <path d="M6 6.200h.1M10 6.200h.1M14 6.200h.1M18 6.200h.1M22 6.200h.1M6 10h.1M10 10h.1M14 10h.1M18 10h.1M22 10h.1M9 14h10" />
                </svg>
              </i>
              Keyboard
            </span>
          </div>
          <TabBar on="Fuel" />
        </div>
      </PhoneStage>
      <div>
        <h2 className="h-loud">
          <Say lines={['Snap it.', 'Say it.', "It's logged."]} />
        </h2>
        <p className="show lede mt-4 lg:mt-6">Estimates you can always change.</p>
      </div>
    </div>
  </section>
);

export default MealsSection;
