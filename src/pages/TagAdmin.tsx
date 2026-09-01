import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import RyznWordLogo from "@/components/RyznWordLogo";
import { EQUIPMENT } from "@/data/equipment";
import { APP_EXERCISES } from "@/data/appExercises";

/* Internal tool: mint tag codes for NFC writing, assign meaning at install
   time (this is the "stock gyms with unsorted tags" moment), and watch taps.
   Talks to /api/tags-admin; the key is the analytics password. */

interface TagRow {
  code: string;
  status?: "provisioned" | "installed" | "retired";
  dest?: string;
  label?: string;
  gym?: string;
  note?: string;
  taps?: number;
}

const KEY_STORAGE = "ryzn-admin-key";
const BASE_STORAGE = "ryzn-tag-base-url";

/* Destination options: stations & machines first (tag on the hardware),
   then every individual library exercise. */
const DESTINATIONS = [
  ...EQUIPMENT.map((eq) => ({
    value: `/equipment/${eq.slug}`,
    label: `${eq.name}${eq.exercises?.length ? ` (station · ${eq.exercises.length} exercises)` : " (machine)"}`,
  })),
  ...APP_EXERCISES.map((ex) => ({
    value: `/exercise/${ex.slug}`,
    label: `${ex.name} — exercise page`,
  })),
];

const TagAdmin = () => {
  const [search] = useSearchParams();
  const [key, setKey] = useState(() => localStorage.getItem(KEY_STORAGE) ?? "");
  const [baseUrl, setBaseUrl] = useState(
    () => localStorage.getItem(BASE_STORAGE) ?? "https://ryznrise.com",
  );
  const [tags, setTags] = useState<TagRow[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [mintCount, setMintCount] = useState(250);

  const [code, setCode] = useState(search.get("code") ?? "");
  const [dest, setDest] = useState(DESTINATIONS[0].value);
  const [gym, setGym] = useState("curl-fitness");
  const [note, setNote] = useState("");

  useEffect(() => {
    document.title = "Tag Admin | RYZN internal";
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY_STORAGE, key);
  }, [key]);
  useEffect(() => {
    localStorage.setItem(BASE_STORAGE, baseUrl);
  }, [baseUrl]);

  const load = useCallback(async () => {
    if (!key) return;
    setError("");
    try {
      const r = await fetch(`/api/tags-admin?key=${encodeURIComponent(key)}`);
      if (!r.ok) throw new Error(r.status === 401 ? "Wrong key" : `HTTP ${r.status}`);
      setTags((await r.json()).tags);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not reach /api/tags-admin — deploy first?");
    }
  }, [key]);

  useEffect(() => {
    load();
  }, [load]);

  const post = async (body: Record<string, unknown>) => {
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/tags-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, ...body }),
      });
      if (!r.ok) throw new Error((await r.json()).error ?? `HTTP ${r.status}`);
      const data = await r.json();
      await load();
      return data;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
      return null;
    } finally {
      setBusy(false);
    }
  };

  const mint = async () => {
    const data = await post({ action: "mint", count: mintCount });
    if (!data?.codes) return;
    const csv =
      "code,url\n" +
      data.codes.map((c: string) => `${c},${baseUrl.replace(/\/$/, "")}/t/${c}`).join("\n");
    const a = document.createElement("a");
    a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    a.download = `ryzn-tags-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const assign = async () => {
    const opt = DESTINATIONS.find((d) => d.value === dest);
    await post({ action: "assign", code: code.trim().toUpperCase(), dest, label: opt?.label ?? "", gym, note });
    setCode("");
    setNote("");
  };

  const stats = useMemo(() => {
    if (!tags) return null;
    return {
      total: tags.length,
      installed: tags.filter((t) => t.status === "installed").length,
      taps: tags.reduce((s, t) => s + (t.taps ?? 0), 0),
    };
  }, [tags]);

  return (
    <main className="min-h-screen bg-background pb-20 text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={28} />
        </Link>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          Tag Admin · internal
        </span>
      </header>

      <div className="mx-auto max-w-5xl px-6 pt-8">
        <h1 className="text-3xl font-bold">NFC tags</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Mint codes for writing, assign each tag when it goes on a machine, watch taps come in.
          Codes carry no meaning until assigned — stock gyms with any tag from the box.
        </p>

        {/* Key + base URL */}
        <div className="mt-6 flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.08em] text-muted-foreground">Admin key</span>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="mt-1 block rounded-lg border border-primary/20 bg-black/20 px-3 py-2 text-sm"
            />
          </label>
          <label className="block flex-1 min-w-[260px]">
            <span className="text-xs uppercase tracking-[0.08em] text-muted-foreground">
              Tag base URL (⚠ confirm before writing tags)
            </span>
            <input
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-primary/20 bg-black/20 px-3 py-2 font-mono text-sm"
            />
          </label>
          <button
            onClick={load}
            className="rounded-lg border border-primary/25 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Refresh
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-[#FF6B6B]">{error}</p>}
        {stats && (
          <p className="mt-3 text-sm text-muted-foreground">
            {stats.total} tags · {stats.installed} installed · {stats.taps} total taps
          </p>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {/* Mint */}
          <div className="glass-card rounded-2xl p-5">
            <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              Mint codes
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Generates codes and downloads a CSV of URLs for the NFC writer.
            </p>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={500}
                value={mintCount}
                onChange={(e) => setMintCount(Number(e.target.value))}
                className="w-24 rounded-lg border border-primary/20 bg-black/20 px-3 py-2 text-sm"
              />
              <button
                onClick={mint}
                disabled={busy || !key}
                className="cta-primary rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-40"
              >
                {busy ? "Working…" : "Mint + download CSV"}
              </button>
            </div>
          </div>

          {/* Assign */}
          <div className="glass-card rounded-2xl p-5">
            <h2 className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              Assign a tag
            </h2>
            <div className="mt-3 grid gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Code (e.g. 7KQ2MD)"
                className="rounded-lg border border-primary/20 bg-black/20 px-3 py-2 font-mono text-sm uppercase"
              />
              <select
                value={dest}
                onChange={(e) => setDest(e.target.value)}
                className="rounded-lg border border-primary/20 bg-background px-3 py-2 text-sm"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  value={gym}
                  onChange={(e) => setGym(e.target.value)}
                  placeholder="Gym slug"
                  className="flex-1 rounded-lg border border-primary/20 bg-black/20 px-3 py-2 text-sm"
                />
                <input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Location note"
                  className="flex-1 rounded-lg border border-primary/20 bg-black/20 px-3 py-2 text-sm"
                />
              </div>
              <button
                onClick={assign}
                disabled={busy || !key || !code.trim()}
                className="cta-primary rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-black disabled:opacity-40"
              >
                Assign — live on next tap
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        {tags && tags.length > 0 && (
          <div className="glass-card mt-6 overflow-x-auto rounded-2xl p-5">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-[0.08em] text-muted-foreground">
                  <th className="pb-2 pr-4">Code</th>
                  <th className="pb-2 pr-4">Status</th>
                  <th className="pb-2 pr-4">Destination</th>
                  <th className="pb-2 pr-4">Gym</th>
                  <th className="pb-2 pr-4">Note</th>
                  <th className="pb-2 pr-4 text-right">Taps</th>
                  <th className="pb-2" />
                </tr>
              </thead>
              <tbody>
                {tags.map((t) => (
                  <tr key={t.code} className="border-t border-white/5">
                    <td className="py-2 pr-4 font-mono">{t.code}</td>
                    <td className="py-2 pr-4">
                      <span
                        className={
                          t.status === "installed"
                            ? "text-primary"
                            : t.status === "retired"
                              ? "text-[#FF6B6B]"
                              : "text-muted-foreground"
                        }
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-2 pr-4">{t.label || t.dest || "—"}</td>
                    <td className="py-2 pr-4">{t.gym || "—"}</td>
                    <td className="py-2 pr-4">{t.note || "—"}</td>
                    <td className="py-2 pr-4 text-right font-mono">{t.taps ?? 0}</td>
                    <td className="py-2 text-right">
                      <button
                        onClick={() => {
                          setCode(t.code);
                          if (t.dest) setDest(t.dest);
                          if (t.gym) setGym(t.gym);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="text-xs text-muted-foreground underline-offset-2 hover:underline"
                      >
                        edit
                      </button>
                      {t.status !== "retired" && (
                        <button
                          onClick={() => post({ action: "retire", code: t.code })}
                          className="ml-3 text-xs text-[#FF6B6B]/80 underline-offset-2 hover:underline"
                        >
                          retire
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
};

export default TagAdmin;
