import { useCallback, useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Navbar from '@/components/landing/Navbar';
import { usePageTitle } from '@/lib/usePageTitle';

/* Visits to this site, for the owner. Numbers come from /api/stats. */

type NameValue = { name: string; value: number };

interface Stats {
  totalPv: number;
  uniqueVisitors: number;
  paths: NameValue[];
  refs: NameValue[];
  sources: NameValue[];
  countries: NameValue[];
  devices: NameValue[];
  daily: { day: string; pv: number; visitors: number }[];
  recent: { ts: number; path: string; ref: string; source?: string; country: string; device: string }[];
  generatedAt: string;
}

const KEY_STORAGE = 'ryzn_analytics_key';
const BLUE = 'hsl(var(--primary-text))';
const GREY = 'hsl(var(--muted-foreground))';

const readKey = () => {
  try {
    return localStorage.getItem(KEY_STORAGE) ?? '';
  } catch {
    return '';
  }
};

const Bars = ({ title, data }: { title: string; data: NameValue[] }) => {
  const top = data.slice(0, 8);
  const max = Math.max(1, ...top.map((d) => d.value));
  return (
    <section>
      <h2 className="text-xl font-semibold">{title}</h2>
      {top.length === 0 ? (
        <p className="mt-3 text-muted-foreground">Nothing yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {top.map((d) => (
            <li key={d.name}>
              <div className="flex justify-between gap-4 text-[0.9375rem]">
                <span className="truncate">{d.name}</span>
                <span className="tabular-nums text-muted-foreground">{d.value.toLocaleString()}</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(d.value / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const Analytics = () => {
  usePageTitle('Visits');
  const [key, setKey] = useState(readKey);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async (k: string) => {
    if (!k) return;
    setLoading(true);
    setError('');
    try {
      const r = await fetch(`/api/stats?key=${encodeURIComponent(k)}`);
      if (r.status === 401) throw new Error('That password is not right.');
      if (!r.ok) throw new Error('The numbers could not be loaded. The visit counter may be offline.');
      setStats((await r.json()) as Stats);
      localStorage.setItem(KEY_STORAGE, k);
    } catch (e) {
      setStats(null);
      setError(e instanceof Error ? e.message : 'The numbers could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(readKey());
  }, [load]);

  if (!stats) {
    return (
      <>
        <Navbar />
        <main id="main" className="mx-auto min-h-screen max-w-md px-6 pt-36">
          <h1 className="text-4xl font-bold">Visits</h1>
          <form
            className="mt-8"
            onSubmit={(e) => {
              e.preventDefault();
              void load(key);
            }}
          >
            <label htmlFor="stats-key" className="font-medium">
              Password
            </label>
            <input
              id="stats-key"
              type="password"
              autoComplete="current-password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="field mt-2"
            />
            {error && (
              <p role="alert" className="mt-3 text-[#FF8A84]">
                {error}
              </p>
            )}
            <button type="submit" disabled={loading} className="btn btn-blue mt-5">
              {loading ? 'Loading' : 'Show visits'}
            </button>
          </form>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-[1080px] px-6 pb-24 pt-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="h-section">Visits</h1>
          <button type="button" onClick={() => void load(key)} className="btn btn-grey">
            {loading ? 'Loading' : 'Refresh'}
          </button>
        </div>
        <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
          {[
            ['Pages opened', stats.totalPv],
            ['Visitors', stats.uniqueVisitors],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-display text-5xl font-bold tabular-nums">{value.toLocaleString()}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-14">
          <h2 className="text-xl font-semibold">Last 30 days</h2>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            <span style={{ color: BLUE }}>Blue</span> is pages opened, grey is visitors.
          </p>
          <div className="mt-5 h-[280px]">
            <ResponsiveContainer>
              <AreaChart data={stats.daily} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" stroke={GREY} fontSize={12} tickLine={false} axisLine={false} minTickGap={24} />
                <YAxis stroke={GREY} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: 'hsl(var(--secondary))', border: 0, borderRadius: 14 }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area dataKey="pv" name="Pages opened" stroke={BLUE} strokeWidth={2} fill={BLUE} fillOpacity={0.14} />
                <Area dataKey="visitors" name="Visitors" stroke={GREY} strokeWidth={2} fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
          <Bars title="Pages" data={stats.paths} />
          <Bars title="Links and codes" data={stats.sources} />
          <Bars title="Came from" data={stats.refs} />
          <Bars title="Countries" data={stats.countries} />
          <Bars title="Devices" data={stats.devices} />
        </div>

        <section className="mt-16">
          <h2 className="text-xl font-semibold">Latest</h2>
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Latest visits">
            <table className="w-full min-w-[640px] text-left text-[0.9375rem]">
              <thead className="text-muted-foreground">
                <tr className="[&>th]:pb-3 [&>th]:pr-5 [&>th]:font-medium">
                  <th scope="col">Time</th>
                  <th scope="col">Page</th>
                  <th scope="col">Came from</th>
                  <th scope="col">Country</th>
                  <th scope="col">Device</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent.map((r, i) => (
                  <tr key={i} className="border-t [&>td]:py-3 [&>td]:pr-5">
                    <td className="whitespace-nowrap text-muted-foreground">{new Date(r.ts).toLocaleString()}</td>
                    <td>{r.path}</td>
                    <td>{r.source && r.source !== '(none)' ? r.source : r.ref}</td>
                    <td>{r.country}</td>
                    <td>{r.device}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
};

export default Analytics;
