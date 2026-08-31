import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BACK_PATHS,
  BACK_VIEWBOX,
  DEFAULT_MAPPING,
  FRONT_VIEWBOX,
  MUSCLE_PATHS,
  pathRegion,
  type MuscleMapping,
  type MusclePath,
} from "@/components/equipment/EquipmentMuscleMap";
import EquipmentMuscleMap from "@/components/equipment/EquipmentMuscleMap";
import { EQUIPMENT, MUSCLE_LABELS } from "@/data/equipment";

/* Internal tool (not linked anywhere): Jack clicks a region on the
   silhouette, tags which muscles it represents in each view, and copies
   the JSON back to Claude. Selections persist in localStorage. */

const STORAGE_KEY = "ryzn-muscle-mapping-v2";
const LEGACY_KEY = "ryzn-muscle-mapping-v1"; // pre-back-artwork; front is still valid
type View = "front" | "back";

const VIEW_PATHS: Record<View, MusclePath[]> = {
  front: MUSCLE_PATHS,
  back: BACK_PATHS,
};
const VIEW_REGION_KEYS: Record<View, string[]> = {
  front: [...new Set(MUSCLE_PATHS.map(pathRegion))],
  back: [...new Set(BACK_PATHS.map(pathRegion))],
};
const VIEW_BOXES: Record<View, string> = { front: FRONT_VIEWBOX, back: BACK_VIEWBOX };

const BACK_LABELS: Record<string, string> = {
  b_trap: "Traps",
  b_delt: "Shoulder Caps",
  b_upperback: "Upper Back",
  b_lat: "Lats",
  b_tricep: "Arm Backs",
  b_forearm: "Forearms",
  b_lowerback: "Lower Back",
  b_glute: "Glutes",
  b_ham: "Back Thighs",
  b_calf: "Calves",
};

const regionLabel = (key: string) =>
  BACK_LABELS[key] ??
  key
    .replace(/^[mb]_/, "")
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const loadMapping = (): MuscleMapping => {
  try {
    // Merge stored tags over the defaults so regions added later (e.g. the
    // designed artwork's calves) show up instead of silently missing.
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.front && parsed?.back?.b_lat) {
        return {
          front: { ...DEFAULT_MAPPING.front, ...parsed.front },
          back: { ...DEFAULT_MAPPING.back, ...parsed.back },
        };
      }
    }
    // Migrate: keep the front tags from the pre-back-artwork version.
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (parsed?.front) {
        return {
          front: { ...DEFAULT_MAPPING.front, ...parsed.front },
          back: JSON.parse(JSON.stringify(DEFAULT_MAPPING.back)),
        };
      }
    }
  } catch {
    /* fall through to defaults */
  }
  return JSON.parse(JSON.stringify(DEFAULT_MAPPING));
};

const MuscleMapper = () => {
  const [view, setView] = useState<View>("front");
  const [selected, setSelected] = useState<string>(VIEW_REGION_KEYS.front[0]);

  const switchView = (v: View) => {
    setView(v);
    setSelected(VIEW_REGION_KEYS[v][0]);
  };
  const [mapping, setMapping] = useState<MuscleMapping>(loadMapping);
  const [copied, setCopied] = useState(false);
  const [previewSlug, setPreviewSlug] = useState("lat-pulldown");

  useEffect(() => {
    document.title = "Muscle Mapper | RYZN internal";
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mapping));
    } catch {
      /* private mode — copying still works */
    }
  }, [mapping]);

  const assigned = mapping[view][selected] ?? [];

  const toggleMuscle = (muscle: string) => {
    setMapping((prev) => {
      const current = prev[view][selected] ?? [];
      const next = current.includes(muscle)
        ? current.filter((m) => m !== muscle)
        : [...current, muscle];
      return { ...prev, [view]: { ...prev[view], [selected]: next } };
    });
  };

  const clearRegion = () =>
    setMapping((prev) => ({ ...prev, [view]: { ...prev[view], [selected]: [] } }));

  const resetAll = () => setMapping(JSON.parse(JSON.stringify(DEFAULT_MAPPING)));

  const json = useMemo(() => JSON.stringify(mapping, null, 2), [mapping]);

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — the textarea below is selectable */
    }
  };

  const mappedCount = (v: View) =>
    VIEW_REGION_KEYS[v].filter((k) => (mapping[v][k] ?? []).length > 0).length;

  const previewItem = EQUIPMENT.find((e) => e.slug === previewSlug) ?? EQUIPMENT[0];

  return (
    <main className="min-h-screen bg-background pb-20 text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <img src="/ryzn-word-white.svg" alt="RYZN" className="h-8 w-auto opacity-90 md:h-10" />
        </Link>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Muscle Mapper · internal
        </span>
      </header>

      <div className="mx-auto max-w-5xl px-6 pt-8">
        <h1 className="text-3xl font-bold">Map the muscle regions</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Tap a region on the body, then tag every muscle it should represent in that view. Left and
          right sides mirror automatically. When you&apos;re done, hit{" "}
          <span className="font-semibold text-foreground">Copy JSON</span> and paste it to Claude.
        </p>

        {/* View toggle + progress */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="glass-card inline-flex rounded-full p-1">
            {(["front", "back"] as View[]).map((v) => (
              <button
                key={v}
                onClick={() => switchView(v)}
                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  view === v
                    ? v === "back"
                      ? "bg-[#45B7D1] text-black"
                      : "bg-primary text-black"
                    : "text-muted-foreground"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            Front {mappedCount("front")}/{VIEW_REGION_KEYS.front.length} · Back{" "}
            {mappedCount("back")}/{VIEW_REGION_KEYS.back.length} regions tagged
          </span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
          {/* Body */}
          <div
            className="glass-card rounded-2xl p-4"
            style={view === "back" ? { borderColor: "rgba(69,183,209,0.35)" } : undefined}
          >
            <div className="mb-2 text-center">
              <span
                className={`inline-block rounded-full px-4 py-1.5 text-sm font-bold uppercase tracking-[0.08em] ${
                  view === "back" ? "bg-[#45B7D1] text-black" : "bg-primary text-black"
                }`}
              >
                {view === "back" ? "Back view" : "Front view"}
              </span>
            </div>
            <svg viewBox={VIEW_BOXES[view]} className="mx-auto h-auto w-full max-w-[340px]">
              {VIEW_PATHS[view].map((m) => {
                const region = pathRegion(m);
                const isSelected = region === selected;
                const isMapped = (mapping[view][region] ?? []).length > 0;
                return (
                  <path
                    key={m.id}
                    d={m.d}
                    fill={
                      isSelected
                        ? "rgba(34,197,94,0.85)"
                        : isMapped
                          ? "rgba(34,197,94,0.28)"
                          : "rgba(140,146,164,0.18)"
                    }
                    stroke={isSelected ? "#22C55E" : "rgba(255,255,255,0.15)"}
                    strokeWidth={isSelected ? 1.5 : 0.75}
                    style={{ cursor: "pointer", transition: "fill 0.2s ease" }}
                    onClick={() => setSelected(region)}
                  />
                );
              })}
            </svg>
            <p className="mt-2 text-center text-xs uppercase tracking-widest text-muted-foreground/50">
              dim green = tagged · bright = selected
            </p>
          </div>

          {/* Assignment panel */}
          <div className="flex flex-col gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  {regionLabel(selected)}{" "}
                  <span className="text-sm font-normal text-muted-foreground">
                    (both sides · {view})
                  </span>
                </h2>
                <button
                  onClick={clearRegion}
                  className="text-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                >
                  Clear
                </button>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                This region lights up when these muscles are worked:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {Object.entries(MUSCLE_LABELS).map(([id, label]) => {
                  const active = assigned.includes(id);
                  return (
                    <button
                      key={id}
                      onClick={() => toggleMuscle(id)}
                      className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "bg-primary font-semibold text-black"
                          : "border border-primary/25 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Region summary for the current view */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
                {view} view summary
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm">
                {VIEW_REGION_KEYS[view].map((key) => {
                  const muscles = mapping[view][key] ?? [];
                  return (
                    <li key={key} className="flex items-baseline justify-between gap-3">
                      <button
                        onClick={() => setSelected(key)}
                        className={`shrink-0 underline-offset-2 hover:underline ${
                          key === selected ? "font-semibold text-primary" : "text-foreground/90"
                        }`}
                      >
                        {regionLabel(key)}
                      </button>
                      <span className="text-right text-muted-foreground">
                        {muscles.length
                          ? muscles.map((m) => MUSCLE_LABELS[m] ?? m).join(", ")
                          : "—"}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Live preview against a real exercise */}
        <div className="glass-card mt-6 rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              Live preview
            </h3>
            <select
              value={previewSlug}
              onChange={(e) => setPreviewSlug(e.target.value)}
              className="rounded-lg border border-primary/25 bg-background px-3 py-2 text-sm text-foreground"
            >
              {EQUIPMENT.map((e) => (
                <option key={e.slug} value={e.slug}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          {previewItem && (
            <div className="mt-4">
              <EquipmentMuscleMap muscles={previewItem.muscles} mapping={mapping} />
            </div>
          )}
        </div>

        {/* Export */}
        <div className="glass-card mt-6 rounded-2xl p-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={copyJson}
              className="cta-primary rounded-lg bg-primary px-6 py-3 font-semibold text-black"
            >
              {copied ? "Copied ✓" : "Copy JSON for Claude"}
            </button>
            <button
              onClick={resetAll}
              className="rounded-lg border border-primary/25 px-5 py-3 font-medium text-muted-foreground hover:text-foreground"
            >
              Reset to defaults
            </button>
            <span className="text-sm text-muted-foreground">
              Saved automatically on this device.
            </span>
          </div>
          <textarea
            readOnly
            value={json}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-4 h-40 w-full rounded-lg border border-primary/15 bg-black/30 p-3 font-mono text-xs text-foreground/80"
          />
        </div>
      </div>
    </main>
  );
};

export default MuscleMapper;
