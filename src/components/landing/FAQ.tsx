import { Plus } from 'lucide-react';
import Say from './Say';
import { MIN_IOS } from '@/lib/site';
import { NEW_APP_OUT } from '@/lib/release';

const FAQS = [
  { q: 'What do I need?', a: `An iPhone with ${MIN_IOS} or later. Apple Watch is optional.` },
  {
    q: 'How do I cancel?',
    a: 'iPhone Settings, your name, Subscriptions, RYZN. Cancel in the free days and you pay nothing.',
  },
  {
    q: 'What are RYZN Tags?',
    a: 'Stickers on gym machines. Hold your phone to one and the exercise opens. No app? You get a free guide.',
  },
  {
    q: 'How exact are photo calories?',
    a: 'They are estimates. A camera cannot see oil or sauce, so you can add it or change any number.',
  },
  {
    q: 'Does it work with Apple Health?',
    a: 'Yes. It reads heart rate, sleep and steps if you allow it, and saves your workouts.',
  },
  ...(NEW_APP_OUT
    ? [{ q: 'Can it plan my week?', a: 'Yes. Tap Build my week, answer two questions, and change anything after.' }]
    : []),
  { q: 'Can I bring workouts from another app?', a: 'Not yet.' },
];

/** Native <details>: works with a keyboard, with find-in-page and without
 *  JavaScript. The shared name keeps one open at a time, so it fits a screen. */
const FAQ = () => (
  <section id="faq" className="panel">
    <div className="panel-in grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <h2 className="h-loud text-center lg:text-left">
        <Say lines={['Questions']} />
      </h2>
      <div className="show rows">
        {FAQS.map((f) => (
          <details key={f.q} name="faq" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium lg:py-5 [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus
                size={20}
                aria-hidden
                className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[40rem] pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
