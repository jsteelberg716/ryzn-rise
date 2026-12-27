import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import {
  EXAMPLES,
  MUSCLE_EFFICIENCY,
  REST_MET,
  SECONDS_PER_REP,
  heartRateCalories,
  ryznCalories,
} from '@/lib/calories';
import { usePageTitle } from '@/lib/usePageTitle';

const n = (v: number) => v.toLocaleString('en-US');

const STEPS = [
  {
    title: 'The weight you moved',
    text: `Weight, reps and how far the weight travels in that exercise give the work done, the same way it is worked out in physics. Muscles turn only about ${Math.round(MUSCLE_EFFICIENCY * 100)}% of their energy into movement, so the app counts what your body had to spend to do it.`,
  },
  {
    title: 'How hard your heart worked',
    text: 'With an Apple Watch, the app compares your average heart rate with your resting heart rate. Without one, it makes an estimate from the kind of exercise.',
  },
  {
    title: 'The time between sets',
    text: `Standing around burns a little too. The app counts each rep as ${SECONDS_PER_REP} seconds of lifting and treats the rest of the workout as light activity, ${REST_MET} times what you burn sitting still.`,
  },
  {
    title: 'The hours after',
    text: 'Your body keeps burning a little more after a workout. The app adds 6% to 14%, depending on how high your heart rate went for your age.',
  },
];

const Validation = () => {
  usePageTitle('How calories are counted');
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-[1080px] px-6 pb-16 pt-28">
        <h1 className="h-section max-w-[16ch]">How RYZN counts calories from lifting</h1>
        <p className="lede mt-5">
          Most formulas look at your heart rate and nothing else. That works for running. When you
          lift, your heart also races from holding your breath, standing up and nerves. RYZN starts
          with the weight you moved.
        </p>

        <ol className="rows mt-14">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid gap-x-12 gap-y-2 py-7 md:grid-cols-[20rem_1fr]">
              <h2 className="flex gap-4 text-xl font-semibold leading-snug">
                <span className="text-primary">{i + 1}</span>
                {s.title}
              </h2>
              <p className="max-w-[40rem] text-[1.0625rem] leading-relaxed text-muted-foreground">
                {s.text}
              </p>
            </li>
          ))}
        </ol>

        <section className="mt-20">
          <h2 className="text-3xl font-bold md:text-4xl">Three workouts, worked out</h2>
          <p className="mt-3 max-w-[40rem] text-[1.0625rem] leading-relaxed text-muted-foreground">
            These are made-up workouts, put through the app's formula and through a well-known heart
            rate formula (Keytel, 2005).
          </p>
          <div className="mt-8">
            <table className="w-full text-left tabular-nums">
              <thead className="text-[0.9375rem] text-muted-foreground">
                <tr className="[&>th]:pb-3 [&>th]:pr-4 [&>th]:align-bottom [&>th]:font-medium sm:[&>th]:pr-6">
                  <th scope="col">Workout</th>
                  <th scope="col" className="hidden sm:table-cell">Weight moved</th>
                  <th scope="col" className="hidden sm:table-cell">Heart rate</th>
                  <th scope="col">From heart rate only</th>
                  <th scope="col">RYZN</th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLES.map((w) => (
                  <tr key={w.id} className="border-t [&>td]:py-5 [&>td]:pr-4 [&>th]:py-5 [&>th]:pr-4 sm:[&>td]:pr-6 sm:[&>th]:pr-6">
                    <th scope="row" className="font-medium">
                      {w.label}
                      <span className="mt-0.5 block text-[0.9375rem] font-normal text-muted-foreground">
                        {w.who}, {w.minutes} minutes
                        <span className="sm:hidden">
                          , {n(w.volumeKg)} kg moved, heart rate {w.avgHR}
                        </span>
                      </span>
                    </th>
                    <td className="hidden sm:table-cell">{n(w.volumeKg)} kg</td>
                    <td className="hidden sm:table-cell">{w.avgHR} average</td>
                    <td>{n(heartRateCalories(w))}</td>
                    <td className="text-xl font-semibold text-primary">
                      {n(ryznCalories(w).total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-20 max-w-[44rem]">
          <h2 className="text-3xl font-bold md:text-4xl">What we do not know yet</h2>
          <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed text-muted-foreground">
            <p>
              Every calorie number is an estimate, ours included. The formula has not been tested in
              a lab against measured breathing, which is the most exact way to do it. Use the number
              to compare your own days, not as an exact count.
            </p>
            <p>
              Watches have the same problem. In 2017, Stanford researchers tested seven wrist
              devices. Heart rate was mostly within 5%. Calories were off by 27% on the best device
              and 93% on the worst.
            </p>
          </div>
        </section>

        <section className="mt-16 max-w-[44rem]">
          <h2 className="text-2xl font-semibold">Sources</h2>
          <ul className="rows mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
            <li className="py-4">
              Shcherbina and others, 2017.{' '}
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/28538708/"
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                Accuracy in wrist-worn, sensor-based measurements of heart rate and energy
                expenditure
              </a>
            </li>
            <li className="py-4">
              Keytel and others, 2005. Prediction of energy expenditure from heart rate monitoring
              during submaximal exercise. Journal of Sports Sciences.
            </li>
            <li className="py-4">
              Whipp and Wasserman, 1969. Efficiency of muscular work. Journal of Applied Physiology.
            </li>
          </ul>
          <p className="mt-6 text-[0.9375rem] text-muted-foreground">
            Patent pending. US provisional application 64/021,144, filed March 30, 2026.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Validation;
