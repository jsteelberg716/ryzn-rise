// The machines a tag can sit on (/equipment/:slug) and the exercises done there.
// The guides themselves live in appExercises.ts, so there is only one copy.

export type MuscleRole = "primary" | "secondary";

export interface EquipmentMuscle {
  muscle: string;
  role: MuscleRole;
}

export interface Equipment {
  slug: string;
  name: string;
  /** Exercise slugs. One: the page goes straight to that guide. */
  exercises?: string[];
  /** Or every exercise that uses this kind of equipment. */
  uses?: string;
}

/* Slugs are printed on tags: rename a machine if you like, never its slug. */
export const EQUIPMENT: Equipment[] = [
  { slug: "lat-pulldown", name: "Lat pulldown", exercises: ["lat-pulldown"] },
  { slug: "seated-cable-row", name: "Seated cable row", exercises: ["seated-cable-row"] },
  { slug: "assisted-pullup", name: "Assisted pull-up and dip", exercises: ["machine-assisted-pull-up", "machine-dips"] },
  { slug: "cable-crossover", name: "Cable machine", uses: "Cable" },
  {
    slug: "smith-machine",
    name: "Smith machine",
    exercises: [
      "smith-machine-squat",
      "smith-machine-bench-press",
      "smith-machine-incline-bench-press",
      "smith-machine-seated-overhead-press",
      "smith-machine-bent-over-row",
      "smith-machine-calf-raise",
    ],
  },
  { slug: "chest-press", name: "Chest press", exercises: ["machine-chest-press"] },
  { slug: "pec-deck", name: "Chest fly", exercises: ["machine-fly", "reverse-machine-fly"] },
  { slug: "shoulder-press", name: "Shoulder press", exercises: ["machine-shoulder-press"] },
  { slug: "ab-crunch", name: "Ab crunch", exercises: ["machine-ab-crunch"] },
  { slug: "back-extension", name: "Back extension", exercises: ["back-extension"] },
  { slug: "leg-press", name: "Leg press", exercises: ["leg-press", "calf-press"] },
  { slug: "leg-extension", name: "Leg extension", exercises: ["leg-extension"] },
  { slug: "seated-leg-curl", name: "Seated leg curl", exercises: ["leg-curl"] },
  { slug: "hip-abduction", name: "Hip abduction and adduction", exercises: ["hip-abduction", "machine-hip-adduction"] },
  { slug: "hack-squat", name: "Hack squat", exercises: ["hack-squat", "reverse-hack-squat"] },
  { slug: "dumbbells", name: "Dumbbells", uses: "Dumbbell" },
  { slug: "barbell", name: "Barbell and rack", uses: "Barbell" },
  { slug: "bodyweight", name: "Mat and bodyweight", uses: "Bodyweight" },
];

export const getEquipment = (slug: string | undefined): Equipment | undefined =>
  EQUIPMENT.find((e) => e.slug === slug);

export const MUSCLE_LABELS: Record<string, string> = {
  chest: "Chest",
  "front-delts": "Front shoulders",
  "side-delts": "Side shoulders",
  "rear-delts": "Rear shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  lats: "Lats",
  "upper-back": "Upper back",
  traps: "Traps",
  "lower-back": "Lower back",
  abs: "Abs",
  obliques: "Obliques",
  quads: "Quads",
  hamstrings: "Hamstrings",
  glutes: "Glutes",
  adductors: "Inner thighs",
  abductors: "Outer glutes",
  calves: "Calves",
  "hip-flexors": "Hip flexors",
};

/** "curl-fitness" -> "Curl Fitness" for the ?g= co-brand line. */
export const prettyGymName = (gymSlug: string): string =>
  gymSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
