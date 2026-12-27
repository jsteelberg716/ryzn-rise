import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import RyznWordLogo from '@/components/RyznWordLogo';
import { APP_STORE_URL, scrollToId } from '@/lib/site';

const LINKS = [
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Questions', to: '/#faq' },
  { label: 'Exercises', to: '/exercises' },
];

/** One bar for every page. See-through at the top, grey once you scroll. */
const Navbar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* A real <dialog>: Escape closes it, focus stays inside, and it returns to
     the menu button afterwards. */
  useEffect(() => {
    const d = menuRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const follow = (to: string) => (e: React.MouseEvent) => {
    setOpen(false);
    const id = to.split('#')[1];
    if (!id || pathname !== '/') return;
    e.preventDefault();
    window.history.replaceState(null, '', `#${id}`);
    /* After the menu has closed, or the page would not scroll yet. */
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-colors duration-300 ${
        pathname === '/'
          ? 'bg-gradient-to-b from-background/70 to-transparent'
          : scrolled
            ? 'bg-background/90 backdrop-blur-xl'
            : ''
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <Link to="/" aria-label="RYZN home" className="-m-2 p-2">
          <RyznWordLogo height={26} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              onClick={follow(to)}
              aria-current={pathname === to ? 'page' : undefined}
              className="py-2 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={APP_STORE_URL}
            className="inline-flex min-h-[40px] items-center rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-[hsl(210_64%_43%)]"
          >
            Get RYZN
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="-mr-2.5 grid h-11 w-11 place-items-center md:hidden"
          >
            <Menu size={24} aria-hidden />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-background p-0 text-foreground backdrop:bg-transparent"
      >
        <div className="flex h-16 items-center justify-between px-6">
          <RyznWordLogo height={26} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="-mr-2.5 grid h-11 w-11 place-items-center"
          >
            <X size={26} aria-hidden />
          </button>
        </div>
        <nav aria-label="Menu" className="rows px-6 pt-4">
          {LINKS.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              onClick={follow(to)}
              className="block py-5 font-display text-2xl font-semibold"
            >
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
    </header>
  );
};

export default Navbar;
