import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import RyznWordLogo from "@/components/RyznWordLogo";

/* Internal tool: dial in the CSS filter that rethemes MoveKit clips
   (gray figure, white bg, red highlight) to RYZN dark + green. The chosen
   filter becomes a constant in the DemoSlot and applies to every clip. */

const VIDEO = "/video/exercises/barbell-bench-press.mp4";

interface FilterState {
  invert: number; // %
  hue: number; // deg
  brightness: number; // %
  contrast: number; // %
  saturate: number; // %
}

/* rawFilter presets use the SVG luma-key filters defined at the bottom of
   the page: no inversion at all — a mask finds the bright background
   (measured: it's a vignette, 0.72–0.97 luminance) and paints just it
   dark, leaving the figure and its shading exactly as filmed. Sliders
   don't apply to these. */
const PRESETS: { name: string; note: string; f?: FilterState; rawFilter?: string }[] = [
  { name: "Original", note: "As purchased", f: { invert: 0, hue: 0, brightness: 100, contrast: 100, saturate: 100 } },
  { name: "Green swap", note: "LIVE on pages now — red → green, light bg", f: { invert: 0, hue: 120, brightness: 100, contrast: 100, saturate: 100 } },
  { name: "True dark", note: "Bg keyed to black, figure untouched", rawFilter: "url(#ryzn-bgkey)" },
  { name: "True dark (safe)", note: "Gentler key — protects figure highlights", rawFilter: "url(#ryzn-bgkey-safe)" },
  { name: "Emerald light", note: "Light bg, richer green", f: { invert: 0, hue: 128, brightness: 102, contrast: 104, saturate: 145 } },
];

const css = (f: FilterState) =>
  `invert(${f.invert}%) hue-rotate(${f.hue}deg) brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%)`;

const Slider = ({
  label,
  min,
  max,
  value,
  onChange,
  unit,
}: {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  unit: string;
}) => (
  <label className="block">
    <span className="flex justify-between text-sm text-muted-foreground">
      <span>{label}</span>
      <span className="font-mono text-foreground">
        {value}
        {unit}
      </span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-1 w-full accent-[#22C55E]"
    />
  </label>
);

const VideoLab = () => {
  const [f, setF] = useState<FilterState>(PRESETS[1].f!);
  const [raw, setRaw] = useState<string | null>(null);
  const [presetName, setPresetName] = useState(PRESETS[1].name);
  const [copied, setCopied] = useState(false);
  const filter = useMemo(() => raw ?? css(f), [raw, f]);

  useEffect(() => {
    document.title = "Video Style Lab | RYZN internal";
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(filter);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* string is visible below */
    }
  };

  const set = (k: keyof FilterState) => (v: number) => {
    setRaw(null);
    setF((prev) => ({ ...prev, [k]: v }));
    setPresetName("Custom");
  };

  return (
    <main className="min-h-screen bg-background pb-20 text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={28} />
        </Link>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Video Style Lab · internal
        </span>
      </header>

      <div className="mx-auto max-w-5xl px-6 pt-8">
        <h1 className="text-3xl font-bold">Restyle the demo clips</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          One CSS filter rethemes every MoveKit clip — red becomes green, light becomes dark. Tap a
          preset, fine-tune, then tell Claude which look wins.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Big preview */}
          <div>
            <div className="glass-card overflow-hidden rounded-2xl">
              <video
                className="aspect-video w-full object-cover"
                src={VIDEO}
                style={{ filter }}
                muted
                autoPlay
                loop
                playsInline
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold">{presetName}</span>
              <code className="rounded-lg bg-black/30 px-3 py-1.5 font-mono text-xs text-foreground/80">
                {filter}
              </code>
              <button
                onClick={copy}
                className="cta-primary rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-black"
              >
                {copied ? "Copied ✓" : "Copy filter"}
              </button>
            </div>
          </div>

          {/* Sliders */}
          <div className={`glass-card h-fit space-y-4 rounded-2xl p-5 ${raw ? "opacity-50" : ""}`}>
            <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              Fine-tune
            </h2>
            {raw && (
              <p className="text-xs text-muted-foreground">
                Tone-curve preset active — dragging a slider switches back to slider mode.
              </p>
            )}
            <Slider label="Invert (dark mode)" min={0} max={100} value={f.invert} onChange={set("invert")} unit="%" />
            <Slider label="Hue shift (red→green)" min={-180} max={180} value={f.hue} onChange={set("hue")} unit="°" />
            <Slider label="Brightness" min={50} max={150} value={f.brightness} onChange={set("brightness")} unit="%" />
            <Slider label="Contrast" min={50} max={150} value={f.contrast} onChange={set("contrast")} unit="%" />
            <Slider label="Color intensity" min={0} max={300} value={f.saturate} onChange={set("saturate")} unit="%" />
          </div>
        </div>

        {/* Preset grid */}
        <h2 className="mt-10 text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
          Presets
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => {
                if (p.rawFilter) {
                  setRaw(p.rawFilter);
                } else {
                  setRaw(null);
                  setF(p.f!);
                }
                setPresetName(p.name);
              }}
              className={`glass-card overflow-hidden rounded-2xl text-left transition-transform hover:-translate-y-1 ${
                presetName === p.name ? "ring-2 ring-primary" : ""
              }`}
            >
              <video
                className="aspect-video w-full object-cover"
                src={VIDEO}
                style={{ filter: p.rawFilter ?? css(p.f!) }}
                muted
                autoPlay
                loop
                playsInline
              />
              <div className="p-3">
                <p className="font-semibold">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* SVG luma-key filters for the "True dark" presets. Pipeline:
          hue-rotate the source red→green, build an alpha mask from
          luminance (steep ramp over the measured bg range), flood dark,
          composite the flood only where the mask says "background", and
          merge it over the untouched figure. */}
      <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
        <defs>
          {/* Aggressive: ramp 0.68→0.84 swallows the whole bg vignette
              (corners measured at 0.72); figure's brightest spots dim a touch. */}
          <filter id="ryzn-bgkey" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="hueRotate" values="120" result="src" />
            <feColorMatrix
              in="src"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.2126 0.7152 0.0722 0 0"
              result="lum"
            />
            <feComponentTransfer in="lum" result="mask">
              <feFuncA
                type="table"
                tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.75 0.95 1 1 1 1"
              />
            </feComponentTransfer>
            <feFlood floodColor="#17171B" result="dark" />
            <feComposite in="dark" in2="mask" operator="in" result="darkbg" />
            <feMerge>
              <feMergeNode in="src" />
              <feMergeNode in="darkbg" />
            </feMerge>
          </filter>
          {/* Safe: ramp 0.79→0.90 never touches the figure; the darkest bg
              corner may keep a faint haze. */}
          <filter id="ryzn-bgkey-safe" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="hueRotate" values="120" result="src" />
            <feColorMatrix
              in="src"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.2126 0.7152 0.0722 0 0"
              result="lum"
            />
            <feComponentTransfer in="lum" result="mask">
              <feFuncA type="table" tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0.95 1 1" />
            </feComponentTransfer>
            <feFlood floodColor="#17171B" result="dark" />
            <feComposite in="dark" in2="mask" operator="in" result="darkbg" />
            <feMerge>
              <feMergeNode in="src" />
              <feMergeNode in="darkbg" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    </main>
  );
};

export default VideoLab;
