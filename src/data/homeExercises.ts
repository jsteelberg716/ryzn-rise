import type { EquipmentMuscle } from './equipment';

/** The five lifts shown on the home page. A small copy, so the home page does
 *  not have to load the whole library; a test checks it against the library. */
export interface HomeExercise {
  slug: string;
  appId: string;
  name: string;
  short: string;
  muscles: EquipmentMuscle[];
}

export const HOME_EXERCISES: HomeExercise[] = [
  {
    slug: 'barbell-bench-press',
    appId: 'barbell_bench_press',
    name: 'Barbell Bench Press',
    short: 'Bench press',
    muscles: [
      { muscle: 'chest', role: 'primary' },
      { muscle: 'front-delts', role: 'secondary' },
      { muscle: 'triceps', role: 'secondary' },
    ],
  },
  {
    slug: 'pull-up',
    appId: 'pull_up',
    name: 'Pull-Up',
    short: 'Pull-up',
    muscles: [
      { muscle: 'lats', role: 'primary' },
      { muscle: 'biceps', role: 'secondary' },
      { muscle: 'upper-back', role: 'secondary' },
      { muscle: 'forearms', role: 'secondary' },
    ],
  },
  {
    slug: 'barbell-back-squat',
    appId: 'barbell_squat',
    name: 'Barbell Back Squat',
    short: 'Squat',
    muscles: [
      { muscle: 'quads', role: 'primary' },
      { muscle: 'glutes', role: 'primary' },
      { muscle: 'hamstrings', role: 'secondary' },
      { muscle: 'lower-back', role: 'secondary' },
      { muscle: 'abs', role: 'secondary' },
    ],
  },
  {
    slug: 'overhead-press',
    appId: 'overhead_press',
    name: 'Overhead Press',
    short: 'Overhead press',
    muscles: [
      { muscle: 'front-delts', role: 'primary' },
      { muscle: 'side-delts', role: 'primary' },
      { muscle: 'triceps', role: 'secondary' },
      { muscle: 'abs', role: 'secondary' },
    ],
  },
  {
    slug: 'romanian-deadlift',
    appId: 'romanian_deadlift',
    name: 'Romanian Deadlift',
    short: 'Romanian deadlift',
    muscles: [
      { muscle: 'hamstrings', role: 'primary' },
      { muscle: 'glutes', role: 'primary' },
      { muscle: 'lower-back', role: 'secondary' },
      { muscle: 'forearms', role: 'secondary' },
    ],
  },
];
