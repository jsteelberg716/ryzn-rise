import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORY_LABELS, EQUIPMENT, MUSCLE_LABELS } from "@/data/equipment";

// Browse-all view: the fallback when someone lands without a tag,
// and Jack's review surface for every equipment page.

const EquipmentIndex = () => {
  const [search] = useSearchParams();
  const gym = search.get("g");
  const gymQuery = gym ? `?g=${gym}` : "";

  useEffect(() => {
    document.title = "Equipment Guides | RYZN";
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 pt-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <img src="/ryzn-word-white.svg" alt="RYZN" className="h-8 w-auto opacity-90 md:h-10" />
        </Link>
      </header>

      <div className="mx-auto max-w-3xl px-6 pb-16 pt-10">
        <div className="equipment-reveal">
          <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-primary">
            Equipment guides
          </span>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
            Every machine, explained.
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Tap a tag on the floor — or pick a machine below.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {EQUIPMENT.map((item, i) => (
            <Link
              key={item.slug}
              to={`/equipment/${item.slug}${gymQuery}`}
              className="glass-card group rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1 equipment-reveal"
              style={{ animationDelay: `${Math.min(i * 0.05, 0.6)}s` }}
            >
              <span className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                {CATEGORY_LABELS[item.category]}
              </span>
              <h2 className="mt-1.5 text-xl font-bold group-hover:text-primary">
                {item.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{item.tagline}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.muscles
                  .filter((m) => m.role === "primary")
                  .map((m) => (
                    <span
                      key={m.muscle}
                      className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary"
                    >
                      {MUSCLE_LABELS[m.muscle] ?? m.muscle}
                    </span>
                  ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default EquipmentIndex;
