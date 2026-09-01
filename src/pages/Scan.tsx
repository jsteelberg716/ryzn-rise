import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AppStoreBadge from "@/components/AppStoreBadge";
import RyznWordLogo from "@/components/RyznWordLogo";
import { getAppExercise } from "@/data/appExercises";

/* /scan?id=<uuid> — the landing for physical NFC tags paired in the iOS app.
   Looks the tag up in Supabase via the public RPC and bounces to the
   exercise page. Pairings live app-side; this page just resolves them.

   CONFIG — fill these in (anon key is the public client key, safe here): */
const SUPABASE_URL = "https://lollolmpbrlmxjkokjkp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_bneD2hPf9w9NhQFIkwNdaQ_lPexoml-"; // publishable key — safe in frontend
const RPC_NAME = "get_tag_exercise_public";
const RPC_PARAM = "p_id";

type State = "resolving" | "unpaired";

/** RPC may return a bare string, a row, or an array of rows — take the first
    value that matches a real exercise id/slug. */
const extractExerciseId = (data: unknown): string | null => {
  const candidates: unknown[] = [];
  const push = (v: unknown) => {
    if (typeof v === "string") candidates.push(v);
    else if (Array.isArray(v)) v.forEach(push);
    else if (v && typeof v === "object") Object.values(v).forEach(push);
  };
  push(data);
  for (const c of candidates) {
    if (typeof c === "string" && getAppExercise(c)) return c;
  }
  return null;
};

const Scan = () => {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const [state, setState] = useState<State>("resolving");
  const id = search.get("id");
  const gym = search.get("g");

  useEffect(() => {
    document.title = "RYZN";
    let cancelled = false;

    const resolve = async () => {
      if (!id || !SUPABASE_URL || !SUPABASE_ANON_KEY) {
        setState("unpaired");
        return;
      }
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${RPC_NAME}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ [RPC_PARAM]: id }),
        });
        if (!r.ok) throw new Error(`rpc ${r.status}`);
        const exerciseId = extractExerciseId(await r.json());
        if (cancelled) return;
        if (exerciseId) {
          navigate(`/exercise/${exerciseId}${gym ? `?g=${gym}` : ""}`, { replace: true });
          return;
        }
        setState("unpaired");
      } catch {
        if (!cancelled) setState("unpaired");
      }
    };
    resolve();
    return () => {
      cancelled = true;
    };
  }, [id, gym, navigate]);

  if (state === "resolving") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="equipment-pulse">
          <RyznWordLogo height={36} />
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={28} />
        </Link>
      </header>
      <div className="flex flex-1 items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md text-center equipment-reveal">
          <a
            href="https://apps.apple.com/us/app/ryzn/id6761982333"
            target="_blank"
            rel="noreferrer"
            className="glass-card block rounded-2xl p-8 transition-transform hover:-translate-y-0.5"
          >
            <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
              RyznScan
            </span>
            <h1 className="mt-3 text-2xl font-bold">Tag detected</h1>
            <p className="mt-3 text-muted-foreground">
              Get RYZN to pair this tag and track every rep on it.
            </p>
            <span className="mt-6 inline-block">
              <AppStoreBadge />
            </span>
          </a>
          <Link
            to="/exercises"
            className="mt-5 inline-block text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            or browse every exercise guide free
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Scan;
