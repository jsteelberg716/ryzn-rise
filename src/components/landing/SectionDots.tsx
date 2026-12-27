/** Where you are, and a way to jump. Wide screens only. */
const SectionDots = ({
  labels,
  current,
  go,
}: {
  labels: string[];
  current: number;
  go: (i: number) => void;
}) => (
  <nav aria-label="Sections" className="fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
    <ul>
      {labels.map((label, i) => (
        <li key={label}>
          <button
            type="button"
            onClick={() => go(i)}
            aria-label={label}
            aria-current={i === current ? 'true' : undefined}
            className="group relative grid h-7 w-7 place-items-center"
          >
            <span
              className={`h-6 w-1.5 rounded-full transition-[transform,background-color] duration-300 ease-out ${
                i === current ? 'bg-primary' : 'scale-y-[0.25] bg-[#76767B] group-hover:bg-foreground'
              }`}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full bg-secondary px-3 py-1 text-sm opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            >
              {label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

export default SectionDots;
