export const APP_STORE_URL = 'https://apps.apple.com/us/app/ryzn/id6761982333';
export const SUPPORT_EMAIL = 'jackwork716@gmail.com';

/** Must match the app's StoreKit products and its paywall. */
export const PRICES = {
  month: 10,
  year: 80,
  yearPerMonth: '6.67',
  yearSaves: '33%',
  trialDays: 3,
  studentMonth: '7.50',
  studentYear: 60,
} as const;

export const EXERCISE_COUNT = 238;
export const MIN_IOS = 'iOS 17';

/** Scroll to a section. Lenis (desktop) owns the scroll position, so go through it. */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const lenis = window.__lenis;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) lenis.scrollTo(el, { offset: -84, immediate: reduce });
  else {
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 84,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }
  return true;
}
