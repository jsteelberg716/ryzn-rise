import { Plus } from 'lucide-react';
import { EXERCISE_COUNT, MIN_IOS, PRICES } from '@/lib/site';
import { NEW_APP_OUT } from '@/lib/release';

const FAQS = [
  {
    q: 'What do I need to use RYZN?',
    a: `An iPhone with ${MIN_IOS} or later. An Apple Watch is optional. There is no Android version.`,
  },
  {
    q: 'What does it cost?',
    a: `$${PRICES.month} a month or $${PRICES.year} a year, after ${PRICES.trialDays} free days. Everything is included.`,
  },
  {
    q: 'How do I cancel?',
    a: 'Open Settings on your iPhone, tap your name, then Subscriptions, then RYZN. You keep access until the end of the time you paid for. Cancel during the free days and you pay nothing.',
  },
  {
    q: 'What are RYZN Tags?',
    a: 'Small stickers a gym puts on its machines. Hold your phone to one and that exercise opens with your last weights in place. If your gym has none, you can ask for them in the app under My Gyms.',
  },
  {
    q: 'Do tags work without the app?',
    a: 'Yes. The tap opens a free page with a clip, the steps and form tips for that machine.',
  },
  {
    q: 'How good are the calories from a photo?',
    a: 'They are an estimate. A camera cannot see oil, sauce or what is under the rice, so you can say or type what it missed, and change any number yourself.',
  },
  {
    q: 'Does it work with Apple Health and Apple Watch?',
    a: 'Yes. With your permission RYZN reads things like heart rate, sleep and steps, and saves your workouts to Apple Health. On the watch you see your heart rate, mark sets done and follow the rest timer.',
  },
  NEW_APP_OUT
    ? {
        q: 'Can it plan my week?',
        a: 'Yes. On an empty Workout page, tap Build my week, say how many days you can train and what you want to work on, and it fills in your days. You can change everything afterwards.',
      }
    : {
        q: 'Which workout plans are included?',
        a: 'Push Pull Legs, Upper Lower, Arnold Split, Bro Split and Full Body. You can change any of them or build your own.',
      },
  {
    q: 'Which exercises are in it?',
    a: `${EXERCISE_COUNT}, from the bench press to cable work and cardio machines. You can look at all of them on the Exercises page.`,
  },
  {
    q: 'Can I bring my workouts from another app?',
    a: 'Not yet.',
  },
];

/** Native <details>: works with a keyboard, with find-in-page and without
 *  JavaScript. */
const FAQ = () => (
  <section id="faq" className="mx-auto max-w-[1200px] px-6 py-20 lg:py-28">
    <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <h2 className="h-section">Questions</h2>
      <div className="rows">
        {FAQS.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus
                size={20}
                aria-hidden
                className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[40rem] pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
