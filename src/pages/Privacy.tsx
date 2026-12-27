import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { SUPPORT_EMAIL } from '@/lib/site';
import { usePageTitle } from '@/lib/usePageTitle';

/* Every line here was checked against the app's code (1.7 and the version after
   it) and against this site. If the app starts to collect, send or keep
   something else, change this page first. */

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-link">
    {children}
  </a>
);

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: 'account',
    title: 'Your account',
    body: (
      <p>
        We keep your email address, your name and, if you use it, your Sign in with Apple ID.
        Passwords are hashed by our database provider, Supabase, so nobody can read them. The key
        that keeps you signed in is stored in the iPhone Keychain.
      </p>
    ),
  },
  {
    id: 'body',
    title: 'Your body and goals',
    body: (
      <p>
        Date of birth, gender, height, weight, training level, goal and activity level. The app
        uses them to work out calories and targets.
      </p>
    ),
  },
  {
    id: 'training',
    title: 'Your training',
    body: (
      <p>
        Exercises, sets, weights, reps, times, cardio, calories burned, routines, weekly splits and
        records. If you allow it, finished workouts are also written to Apple Health.
      </p>
    ),
  },
  {
    id: 'food',
    title: 'Your food',
    body: (
      <>
        <p>
          Meals, food photos, calories and macros, water, alcohol, weight, and small notes about
          what you usually eat, such as "prefers oat milk". If you correct a meal, the text of the
          correction is saved with it.
        </p>
        <p>
          When you speak a meal, Apple's speech recognition turns it into text. We keep the text,
          not the recording.
        </p>
      </>
    ),
  },
  {
    id: 'health',
    title: 'Apple Health',
    body: (
      <>
        <p>
          With your permission, RYZN reads heart rate, resting heart rate, heart rate variability,
          active energy, steps, body fat and sleep. It writes workouts, the calories you burned and
          heart rate from a workout.
        </p>
        <p>
          Some of this is saved to your RYZN account so it is there on your other devices: sleep
          times, sleep stages and sleep score, and the heart rate and calories of your workouts. It
          is never used for advertising and never sold.
        </p>
        <p>You can turn this off at any time in the Health app or in iPhone Settings.</p>
      </>
    ),
  },
  {
    id: 'teams',
    title: 'Teams and coaches, version 1.7 and older',
    body: (
      <>
        <p>
          Older versions let you join a team. If you joined one, the staff of that team can see your
          workouts, your weight, height, age and gender, and daily totals: calories and macros,
          heart rate, steps, active energy, water, how often you opened the app, and sleep unless
          you hid it.
        </p>
        <p>
          Teams are gone from newer versions. Team information that was already saved stays on our
          server while version 1.7 is still in use. Leave the team in the app to stop sharing, or
          delete your account to remove your information.
        </p>
      </>
    ),
  },
  {
    id: 'ai',
    title: 'Artificial intelligence',
    body: (
      <>
        <p>
          The app asks before it sends anything to an AI company for the first time. If you say no,
          AI features stay off and you can still log everything by hand. To change your mind, open
          Settings in the app. In version 1.7 it is under Account, Reset AI Consent. In newer
          versions it is under Food and AI.
        </p>
        <p>
          <strong>What is sent:</strong> the photo, the text of what you said or the message you
          typed, up to 24 hours of the same conversation, a short profile with your goal and calorie
          target, and the notes about what you usually eat. A photo can be a meal, or a machine you
          want the app to recognize. The Coach in version 1.7 also uses your routine, training,
          heart rate and sleep to answer you.
        </p>
        <p>
          <strong>Who receives it:</strong> version 1.7 uses{' '}
          <A href="https://openai.com/policies/row-privacy-policy/">OpenAI</A> and, as a backup,{' '}
          <A href="https://www.anthropic.com/legal/privacy">Anthropic</A>. Newer versions use{' '}
          <A href="https://policies.google.com/privacy">Google</A> (Gemini) for meal photos and
          voice logs, OpenAI for workout help, and Anthropic for evening summaries. Each can stand
          in for another when one is down.
        </p>
        <p>
          Requests go through our own server. It records which model was used, how long it took, what
          it cost and whether it worked. It does not record the photo, the text or the answer.
        </p>
      </>
    ),
  },
  {
    id: 'location',
    title: 'Location',
    body: (
      <>
        <p>RYZN uses your location only for these things, and only if you allow it:</p>
        <ul>
          <li>
            Outdoor cardio: distance, pace and the route on your map. It stops when you end the
            session. The route is saved with that session in your account.
          </li>
          <li>
            Finishing a workout you forgot to end: the app notes where a workout began and finishes
            it when you leave the area.
          </li>
          <li>
            Saved gyms: a welcome message when you arrive. Your saved gyms stay on your iPhone.
          </li>
          <li>
            Restaurant meals, in newer versions: the app looks up nearby places with Apple Maps and
            sends the names of up to four of them, never your coordinates, along with the meal photo
            to find the right dish.
          </li>
        </ul>
        <p>
          Location is never sold and never used for advertising. You can delete a cardio session
          with its route from your history.
        </p>
      </>
    ),
  },
  {
    id: 'tags',
    title: 'RYZN Tags',
    body: (
      <p>
        A tag on a machine holds a link and a short code, nothing about you. If you set up your own
        tags, the code and the exercise you chose are saved in your account. If a gym set up the
        tag, tapping it opens a page on this site, and we count how often each tag is tapped.
      </p>
    ),
  },
  {
    id: 'photos',
    title: 'Photos',
    body: (
      <p>
        Food photos, progress photos and your profile picture are stored in private folders. RYZN
        only sees the photos you take in the app or pick yourself. It does not recognize faces. A
        photo of a machine is used to recognize it and is not saved to your account.
      </p>
    ),
  },
  {
    id: 'payments',
    title: 'Payments',
    body: (
      <p>
        Apple handles every payment. We never see your card. We store whether you have a
        subscription, which one, and Apple's transaction number.
      </p>
    ),
  },
  {
    id: 'messages',
    title: 'Messages, ratings and bug reports',
    body: (
      <p>
        When you write to us from the app we receive your text, any picture you add, your app
        version, iOS version and iPhone model. Ratings you leave in the app are saved with your
        account. A rating can be shown on this site without your name.
      </p>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <>
        <p>
          We count visits. For each page we record its address, the site you came from, your country,
          the kind of device, the screen size and the time zone. A random number is kept in your
          browser so we can tell a new visit from a repeat one. It is not linked to your name or to
          your RYZN account. There are no advertising cookies.
        </p>
        <p>
          The feedback form saves your answers and the name of your browser. If you use its
          microphone, your browser turns speech into text, and Anthropic tidies up the
          punctuation. The help chat answers inside your browser. What you type there is not sent
          to us.
        </p>
      </>
    ),
  },
  {
    id: 'services',
    title: 'Other services the app uses',
    body: (
      <ul>
        <li>Supabase stores accounts and data in the United States.</li>
        <li>Open Food Facts looks up barcodes. It receives the barcode only.</li>
        <li>USDA FoodData Central looks up foods. It receives the food name only.</li>
        <li>Unsplash supplies recipe pictures.</li>
        <li>Apple provides Health, payments, maps and Sign in with Apple.</li>
        <li>Vercel hosts this website.</li>
      </ul>
    ),
  },
  {
    id: 'phone',
    title: 'On your iPhone',
    body: (
      <p>
        Settings, saved gyms, cached meal photos, anything waiting to be uploaded, and the numbers
        shown in widgets are kept on your phone.
      </p>
    ),
  },
  {
    id: 'selling',
    title: 'We do not sell your data',
    body: (
      <p>
        No advertisers, no data brokers, no advertising code in the app, and no tracking across
        other apps.
      </p>
    ),
  },
  {
    id: 'rights',
    title: 'See, change or delete it',
    body: (
      <>
        <p>
          You can edit your profile, delete single entries, or delete your whole account in the
          app's Settings. Deleting your account removes your data from our database right away and
          cannot be undone. You can turn off Health, camera, microphone, photos, speech and
          location in iPhone Settings.
        </p>
        <p>
          We keep your data for as long as you have an account. Technical AI records are deleted
          after 90 days. If you live in California or the European Union, you can use your rights
          under the CCPA and GDPR the same way, or by writing to us.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <p>
        Everything travels over an encrypted connection and is stored encrypted. Database rules
        limit each account to its own data, except for the team sharing described above.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        RYZN is rated 12+. We do not knowingly collect data from anyone under 13. If you think a
        child has an account, write to us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes',
    body: (
      <p>
        If something important changes, we tell you in the app and update the date at the top of
        this page.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <p>
        RYZN is made and run by Jack Steelberg as a sole proprietor. Questions go to{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-link">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
    ),
  },
];

const Privacy = () => {
  usePageTitle('Privacy');
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-[1080px] px-6 pb-16 pt-28">
        <h1 className="h-section">Privacy</h1>
        <p className="mt-3 text-muted-foreground">In effect from December 27, 2026</p>
        <p className="lede mt-6">
          What the RYZN app and this website collect, where it goes, and how to delete it.
        </p>
        <div className="rows mt-12">
          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="grid scroll-mt-24 gap-x-12 gap-y-3 py-8 md:grid-cols-[17rem_1fr]"
            >
              <h2 className="text-xl font-semibold leading-snug">{s.title}</h2>
              <div className="max-w-[40rem] space-y-4 text-[1.0625rem] leading-relaxed text-muted-foreground [&_li]:mt-2 [&_strong]:font-semibold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Privacy;
