import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import RyznWordLogo from "@/components/RyznWordLogo";

// Landing spot for a tapped tag that hasn't been assigned yet.

const TagSetup = () => {
  const [search] = useSearchParams();
  const code = search.get("code");

  useEffect(() => {
    document.title = "Tag setup | RYZN";
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={28} />
        </Link>
      </header>
      <div className="flex flex-1 items-center justify-center px-6 pb-16">
        <div className="glass-card w-full max-w-md rounded-2xl p-8 text-center equipment-reveal">
          <h1 className="text-2xl font-bold">This tag isn&apos;t set up yet</h1>
          <p className="mt-3 text-muted-foreground">
            It&apos;ll be live soon. In the meantime, every exercise guide is a tap away.
          </p>
          <Link
            to="/exercises"
            className="cta-primary mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-black"
          >
            Browse the exercise library
          </Link>
          {code && (
            <p className="mt-8 text-xs text-muted-foreground/60">
              Staff?{" "}
              <Link to={`/tag-admin?code=${code}`} className="underline underline-offset-2">
                Set up tag {code}
              </Link>
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default TagSetup;
