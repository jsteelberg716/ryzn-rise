/** The numbers in the calorie examples, worked out the way the app does it
 *  (Core/Calculators/WorkoutMETEngine.swift), so the site can never drift from
 *  a typed-in figure. */

export interface WorkoutExample {
  id: string;
  label: string;
  who: string;
  sex: 'M' | 'F';
  age: number;
  kg: number;
  minutes: number;
  /** Total weight moved, kg. */
  volumeKg: number;
  /** Average distance the weight travels each rep, metres. */
  rangeM: number;
  reps: number;
  avgHR: number;
  peakHR: number;
  restingHR: number;
}

export const EXAMPLES: WorkoutExample[] = [
  { id: 'heavy', label: 'Heavy day', who: 'Man, 25, 90 kg', sex: 'M', age: 25, kg: 90, minutes: 60, volumeKg: 28000, rangeM: 0.55, reps: 350, avgHR: 130, peakHR: 170, restingHR: 70 },
  { id: 'light', label: 'Lighter weights', who: 'Woman, 28, 60 kg', sex: 'F', age: 28, kg: 60, minutes: 45, volumeKg: 8000, rangeM: 0.45, reps: 320, avgHR: 135, peakHR: 160, restingHR: 65 },
  { id: 'steady', label: 'Steady session', who: 'Man, 50, 85 kg', sex: 'M', age: 50, kg: 85, minutes: 50, volumeKg: 14000, rangeM: 0.45, reps: 280, avgHR: 115, peakHR: 140, restingHR: 75 },
];

const GRAVITY = 9.81;
const JOULES_PER_KCAL = 4184;
export const MUSCLE_EFFICIENCY = 0.22;
export const REST_MET = 2.5;
export const SECONDS_PER_REP = 3;

export function ryznCalories(w: WorkoutExample) {
  const work = (w.volumeKg * GRAVITY * w.rangeM) / JOULES_PER_KCAL;
  const strain = Math.min(Math.max(w.avgHR / w.restingHR, 1), 3.5);
  const after = 1 + 0.06 + (0.08 * w.peakHR) / (220 - w.age);
  const lifting = (work / MUSCLE_EFFICIENCY) * strain * after;
  const restHours = (w.minutes - (w.reps * SECONDS_PER_REP) / 60) / 60;
  const resting = REST_MET * w.kg * restHours;
  return {
    lifting: Math.round(lifting),
    resting: Math.round(resting),
    total: Math.round(lifting + resting),
  };
}

/** Keytel et al. 2005: calories from heart rate, weight and age. */
export function heartRateCalories(w: WorkoutExample) {
  const perMinute =
    (w.sex === 'M'
      ? -55.0969 + 0.6309 * w.avgHR + 0.1988 * w.kg + 0.2017 * w.age
      : -20.4022 + 0.4472 * w.avgHR - 0.1263 * w.kg + 0.074 * w.age) / 4.184;
  return Math.round(perMinute * w.minutes);
}
