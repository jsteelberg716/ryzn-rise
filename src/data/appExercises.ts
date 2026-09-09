// GENERATED from RYZN-Exercise-Library-239.md + content workflow.
// Regenerate with scratchpad/gen-app-exercises.mjs — do not hand-edit rows.
// 2026-09-09: pec_deck row removed by hand — the app merged it into
// machine_fly (same machine, same clip), so the library is 238 now. If this
// file is ever regenerated, drop pec_deck again. Hand-maintained exports
// (EXERCISE_REDIRECTS, LIMB_TOGGLES) live below the generated array.
import type { EquipmentMuscle } from "./equipment";

export interface AppExercise {
  slug: string;
  /** Stable iOS app id — the join key; URLs by appId never break on rename. */
  appId: string;
  name: string;
  group: string;
  equipment: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  isTimer: boolean;
  videoUrl: string;
  posterUrl: string;
  tagline: string;
  muscles: EquipmentMuscle[];
  steps: string[];
  mistakes: string[];
  setupNote: string;
}

export const APP_GROUPS = [
  "Chest",
  "Back",
  "Shoulders",
  "Arms",
  "Legs",
  "Core",
  "Full Body",
  "Cardio",
] as const;

export const APP_EXERCISES: AppExercise[] = [
  {
    slug: "barbell-bench-press",
    appId: "barbell_bench_press",
    name: "Barbell Bench Press",
    group: "Chest",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-bench-press.mp4",
    posterUrl: "/video/exercises/barbell-bench-press-poster.webp",
    tagline: "The classic barbell press for building your whole chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Lie back, eyes under the bar, feet flat, grip slightly wider than shoulders.",
      "Unrack the bar and hold it steady over your chest.",
      "Lower the bar to mid-chest with control.",
      "Press back up until your arms are straight."
    ],
    mistakes: [
      "Keep your feet flat on the floor",
      "Touch the bar to your chest, don't bounce it",
      "Keep wrists stacked over your elbows",
      "Use a spotter or safety arms when going heavy"
    ],
    setupNote: "Start with just the bar to learn the path."
  },
  {
    slug: "barbell-floor-press",
    appId: "barbell_floor_press",
    name: "Barbell Floor Press",
    group: "Chest",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-floor-press.mp4",
    posterUrl: "/video/exercises/barbell-floor-press-poster.webp",
    tagline: "A bench press from the floor, easier on shoulders",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar low in a rack and lie underneath it.",
      "Grip slightly wider than shoulders and unrack the bar.",
      "Lower until your upper arms rest gently on the floor.",
      "Pause briefly, then press back to straight arms."
    ],
    mistakes: [
      "Let your arms settle softly, don't crash them down",
      "Keep your lower back relaxed on the floor",
      "Pause on the floor before pressing"
    ],
    setupNote: "Set the hooks low enough to reach lying down."
  },
  {
    slug: "cable-chest-press",
    appId: "cable_chest_press",
    name: "Cable Chest Press",
    group: "Chest",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-chest-press.mp4",
    posterUrl: "/video/exercises/cable-chest-press-poster.webp",
    tagline: "A smooth, joint-friendly chest press using cables",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to chest height and pick a light weight.",
      "Grab the handles and step forward, one foot ahead for balance.",
      "Press both handles forward until your arms are straight.",
      "Return slowly until your hands reach chest level."
    ],
    mistakes: [
      "Keep a slight forward lean the whole time",
      "Move slowly on the way back",
      "Keep shoulders down, away from your ears"
    ],
    setupNote: "Pulleys at chest height; stagger your stance for balance."
  },
  {
    slug: "cable-fly",
    appId: "cable_fly",
    name: "Cable Fly",
    group: "Chest",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-pec-fly.mp4",
    posterUrl: "/video/exercises/cable-pec-fly-poster.webp",
    tagline: "Hugging motion that stretches and squeezes your chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to chest height with a light weight.",
      "Hold the handles, step forward, arms wide with soft elbows.",
      "Bring your hands together in a wide hugging arc.",
      "Open back up slowly until you feel a gentle stretch."
    ],
    mistakes: [
      "Keep elbows slightly bent, not locked",
      "Stop the stretch before your shoulders strain",
      "Squeeze with your chest, not your hands"
    ],
    setupNote: "Light weight — this move is about the stretch, not the load."
  },
  {
    slug: "cable-low-to-high-fly",
    appId: "cable_low_to_high_fly",
    name: "Cable Low-to-High Fly",
    group: "Chest",
    equipment: "Cable",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/cable-low-to-high-fly.mp4",
    posterUrl: "/video/exercises/cable-low-to-high-fly-poster.webp",
    tagline: "Upward cable sweep that targets your upper chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to the lowest position with a light weight.",
      "Hold the handles at your sides, palms facing forward.",
      "Sweep your hands up and together to shoulder height.",
      "Lower slowly back along the same path."
    ],
    mistakes: [
      "Lift with your chest, not by shrugging",
      "Keep a soft bend in your elbows",
      "Finish at shoulder height, not overhead"
    ],
    setupNote: "Pulleys at the bottom; step forward so cables stay taut."
  },
  {
    slug: "chest-dip",
    appId: "chest_dip",
    name: "Chest Dip",
    group: "Chest",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/parralel-bar-dips.mp4",
    posterUrl: "/video/exercises/parralel-bar-dips-poster.webp",
    tagline: "Bodyweight press on bars for chest and triceps",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Grip parallel bars, jump to straight arms, lean slightly forward.",
      "Lower until your upper arms are about parallel to the floor.",
      "Press back up to straight arms."
    ],
    mistakes: [
      "Go only as deep as your shoulders feel comfortable",
      "Lean forward to work your chest more",
      "Use the assisted dip machine if reps feel hard"
    ],
    setupNote: "Hard on shoulders — use an assisted machine until dips feel easy."
  },
  {
    slug: "decline-bench-press",
    appId: "decline_bench_press",
    name: "Decline Bench Press",
    group: "Chest",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/decline-barbell-bench-press.mp4",
    posterUrl: "/video/exercises/decline-barbell-bench-press-poster.webp",
    tagline: "Barbell press on a downward bench for lower chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bench to a slight decline and hook in your feet.",
      "Grip slightly wider than shoulders and unrack the bar.",
      "Lower the bar to your lower chest with control.",
      "Press up until your arms are straight."
    ],
    mistakes: [
      "Secure your feet before lifting the bar",
      "Lower to your lower chest, not your neck",
      "Ask for a spotter to hand off the bar"
    ],
    setupNote: "Have someone hand you the bar — unracking on a decline is awkward."
  },
  {
    slug: "decline-dumbbell-bench-press",
    appId: "decline_db_bench_press",
    name: "Decline Dumbbell Bench Press",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-decline-bench-press.mp4",
    posterUrl: "/video/exercises/dumbbell-decline-bench-press-poster.webp",
    tagline: "Dumbbell press on a decline for lower chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a slight decline, hook in your feet, dumbbells on your thighs.",
      "Lie back, bringing the dumbbells with you to chest level.",
      "Press both dumbbells up until your arms are straight.",
      "Lower slowly to the sides of your chest."
    ],
    mistakes: [
      "Start lighter than your flat bench weight",
      "Keep the dumbbells over your chest, not your face",
      "Lower with control — dumbbells drift on a decline"
    ],
    setupNote: "Getting set up is the hard part — go light at first."
  },
  {
    slug: "decline-dumbbell-fly",
    appId: "db_decline_fly",
    name: "Decline Dumbbell Fly",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-decline-chest-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-decline-chest-fly-poster.webp",
    tagline: "Wide-arm stretch on a decline bench for your chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a slight decline, secure your feet, hold light dumbbells above chest.",
      "Open your arms wide with a soft bend in your elbows.",
      "Lower until you feel a gentle stretch across your chest.",
      "Squeeze the dumbbells back together over your chest."
    ],
    mistakes: [
      "Keep elbows slightly bent the whole time",
      "Stop where the stretch feels comfortable",
      "Choose lighter dumbbells than for presses"
    ],
    setupNote: "Go lighter than you think — flys punish heavy weights."
  },
  {
    slug: "decline-machine-chest-press",
    appId: "machine_decline_press",
    name: "Decline Machine Chest Press",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/decline-machine-chest-press.mp4",
    posterUrl: "/video/exercises/decline-machine-chest-press-poster.webp",
    tagline: "Guided machine press that hits your lower chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles line up with your lower chest.",
      "Pick a light weight and grip the handles.",
      "Press the handles forward until your arms are straight.",
      "Return slowly until your hands are near your chest."
    ],
    mistakes: [
      "Keep your back against the pad",
      "Adjust the seat before adding weight",
      "Return slowly instead of letting the stack drop"
    ],
    setupNote: "Seat height matters most — handles should sit at lower-chest level."
  },
  {
    slug: "decline-push-up",
    appId: "decline_push_up",
    name: "Decline Push-Up",
    group: "Chest",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/decline-push-up.mp4",
    posterUrl: "/video/exercises/decline-push-up-poster.webp",
    tagline: "Push-up with feet raised to hit upper chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Place your feet on a bench or box, hands on the floor.",
      "Set hands slightly wider than shoulders, body in a straight line.",
      "Lower your chest toward the floor with control.",
      "Push back up until your arms are straight."
    ],
    mistakes: [
      "Keep your body in one straight line",
      "Look at the floor, not forward",
      "Start with a low step if it feels hard"
    ],
    setupNote: "The higher your feet, the harder it gets — start low."
  },
  {
    slug: "dumbbell-bench-press",
    appId: "dumbbell_bench_press",
    name: "Dumbbell Bench Press",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-bench-press.mp4",
    posterUrl: "/video/exercises/dumbbell-bench-press-poster.webp",
    tagline: "Chest press with dumbbells, each arm working alone",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Choose light dumbbells, sit on the bench, rest them on thighs.",
      "Lie back, bringing the dumbbells to your chest.",
      "Press both up until arms are straight over your chest.",
      "Lower slowly to the sides of your chest."
    ],
    mistakes: [
      "Kick the dumbbells up with your knees as you lie back",
      "Keep the dumbbells moving evenly together",
      "Lower to a comfortable depth, not as far as possible"
    ],
    setupNote: "Use your knees to help lift dumbbells into position."
  },
  {
    slug: "dumbbell-floor-press",
    appId: "db_floor_press",
    name: "Dumbbell Floor Press",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/floor-press.mp4",
    posterUrl: "/video/exercises/floor-press-poster.webp",
    tagline: "Dumbbell press from the floor, gentle on shoulders",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on the floor with knees bent, dumbbells at your chest.",
      "Press both dumbbells up until your arms are straight.",
      "Lower slowly until your upper arms rest on the floor.",
      "Pause briefly, then press again."
    ],
    mistakes: [
      "Let your arms settle softly on the floor",
      "Keep wrists stacked over your elbows",
      "Keep your lower back relaxed, not arched"
    ],
    setupNote: "No bench needed — a great first pressing move."
  },
  {
    slug: "dumbbell-fly",
    appId: "dumbbell_fly",
    name: "Dumbbell Fly",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-chest-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-chest-fly-poster.webp",
    tagline: "Wide hugging motion that stretches your chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a flat bench holding light dumbbells above your chest.",
      "Open your arms wide with a soft bend in your elbows.",
      "Lower until you feel a gentle stretch across your chest.",
      "Bring the dumbbells back together in a hugging arc."
    ],
    mistakes: [
      "Keep elbows slightly bent, never locked",
      "Go lighter than you would for presses",
      "Stop the stretch where your shoulders feel fine"
    ],
    setupNote: "Light dumbbells only — the stretch does the work."
  },
  {
    slug: "high-cable-crossover",
    appId: "cable_crossover_high",
    name: "High Cable Crossover",
    group: "Chest",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-high-to-low-fly.mp4",
    posterUrl: "/video/exercises/cable-high-to-low-fly-poster.webp",
    tagline: "Sweeping cable move that squeezes the lower chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to the highest position and pick a light weight.",
      "Grab a handle in each hand and step forward into a split stance.",
      "Pull the handles down and together until your hands meet at hip height.",
      "Let your arms open back out slowly, then repeat."
    ],
    mistakes: [
      "Keep a slight bend in your elbows the whole time",
      "Hinge slightly forward and hold that position",
      "Move slowly; let your chest, not momentum, do the work"
    ],
    setupNote: "Both pulleys at the very top; light weight works best here."
  },
  {
    slug: "incline-barbell-bench-press",
    appId: "incline_barbell_bench",
    name: "Incline Barbell Bench Press",
    group: "Chest",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-incline-bench-press.mp4",
    posterUrl: "/video/exercises/barbell-incline-bench-press-poster.webp",
    tagline: "Builds your upper chest and pressing strength",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bench to about 30 degrees and start with a light bar.",
      "Lie back, grip the bar just wider than shoulders, and unrack it.",
      "Lower the bar to your upper chest with control.",
      "Press it back up until your arms are straight."
    ],
    mistakes: [
      "Touch your upper chest, not your neck",
      "Keep your feet flat on the floor",
      "Lower with control instead of bouncing off your chest",
      "Use a spotter or safety arms when going heavier"
    ],
    setupNote: "About 30 degrees of incline; steeper shifts the work to shoulders."
  },
  {
    slug: "incline-dumbbell-fly",
    appId: "db_incline_fly",
    name: "Incline Dumbbell Fly",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-incline-chest-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-incline-chest-fly-poster.webp",
    tagline: "Stretches and squeezes the upper chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bench to about 30 degrees and grab light dumbbells.",
      "Lie back and hold the dumbbells above your chest, palms facing in.",
      "Open your arms wide in a slow arc until you feel a stretch.",
      "Squeeze your chest to bring the dumbbells back together."
    ],
    mistakes: [
      "Keep a soft bend in your elbows, like hugging a tree",
      "Lower only until you feel a gentle stretch",
      "Choose lighter dumbbells than you would for a press"
    ],
    setupNote: "Go lighter than you think; flys reward control, not weight."
  },
  {
    slug: "incline-dumbbell-press",
    appId: "incline_dumbbell_press",
    name: "Incline Dumbbell Press",
    group: "Chest",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-incline-bench-press.mp4",
    posterUrl: "/video/exercises/dumbbell-incline-bench-press-poster.webp",
    tagline: "Builds upper chest with each arm working on its own",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bench to about 30 degrees and sit with dumbbells on thighs.",
      "Kick the dumbbells up one at a time as you lie back.",
      "Press them up over your chest until your arms are straight.",
      "Lower slowly until the dumbbells reach chest level, then press again."
    ],
    mistakes: [
      "Keep your elbows at about 45 degrees, not flared wide",
      "Lower both dumbbells at the same speed",
      "Plant your feet flat before your first rep"
    ],
    setupNote: "Use your knees to kick each dumbbell into position safely."
  },
  {
    slug: "incline-push-up",
    appId: "incline_push_up",
    name: "Incline Push-Up",
    group: "Chest",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/incline-push-up.mp4",
    posterUrl: "/video/exercises/incline-push-up-poster.webp",
    tagline: "An easier push-up using a raised surface",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Place your hands on a bench or bar at about hip height.",
      "Walk your feet back until your body forms a straight line.",
      "Bend your elbows to lower your chest toward the surface.",
      "Push back up until your arms are straight."
    ],
    mistakes: [
      "Keep your hips in line, no sagging or piking",
      "Lower until your chest nearly touches the surface",
      "Move to a lower surface as it gets easier"
    ],
    setupNote: "The higher the surface, the easier the push-up."
  },
  {
    slug: "landmine-press",
    appId: "landmine_press",
    name: "Landmine Press",
    group: "Chest",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/landmine-press.mp4",
    posterUrl: "/video/exercises/landmine-press-poster.webp",
    tagline: "A shoulder-friendly press using an angled barbell",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Wedge a barbell into a landmine and load a light plate.",
      "Hold the end at chest height with both hands, feet shoulder-width apart.",
      "Press the bar up and forward until your arms are straight.",
      "Lower it back to your chest with control."
    ],
    mistakes: [
      "Keep your ribs down; avoid leaning back as you press",
      "Press slightly forward, following the bar's natural arc",
      "Squeeze your glutes to keep your body steady"
    ],
    setupNote: "No landmine attachment? A sturdy corner works fine."
  },
  {
    slug: "machine-chest-press",
    appId: "machine_chest_press",
    name: "Machine Chest Press",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-chest-press.mp4",
    posterUrl: "/video/exercises/machine-chest-press-poster.webp",
    tagline: "A guided press that keeps the movement safe and simple",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles line up with mid-chest, weight light.",
      "Sit tall with your back against the pad and grip the handles.",
      "Press the handles forward until your arms are nearly straight.",
      "Return slowly until your hands are back beside your chest."
    ],
    mistakes: [
      "Keep your back against the pad the whole set",
      "Stop just short of locking your elbows",
      "Return slowly so the stack never slams"
    ],
    setupNote: "Handles should line up with the middle of your chest."
  },
  {
    slug: "machine-dips",
    appId: "machine_dips",
    name: "Machine Dips",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-dips.mp4",
    posterUrl: "/video/exercises/machine-dips-poster.webp",
    tagline: "Dips with the machine doing the balancing for you",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a light weight and adjust the seat so handles sit beside hips.",
      "Grip the handles and sit tall with your feet flat.",
      "Press down until your arms are straight, leaning slightly forward.",
      "Bend your elbows to return slowly to the start."
    ],
    mistakes: [
      "Lean slightly forward to feel it in your chest",
      "Keep your shoulders down, away from your ears",
      "Move through a full range instead of tiny pulses"
    ],
    setupNote: "A slight forward lean shifts the work onto your chest."
  },
  {
    slug: "machine-fly",
    appId: "machine_fly",
    name: "Machine Fly",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-pec-fly.mp4",
    posterUrl: "/video/exercises/machine-pec-fly-poster.webp",
    tagline: "A hugging motion that isolates your chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles sit at chest height, weight light.",
      "Sit back and grab a handle in each hand, elbows slightly bent.",
      "Bring the handles together in front of your chest and squeeze.",
      "Open your arms slowly back to a comfortable stretch."
    ],
    mistakes: [
      "Keep your elbows slightly bent and locked in that shape",
      "Open only as far as feels comfortable on your shoulders",
      "Pause and squeeze for a second when the handles meet"
    ],
    setupNote: "Adjust the seat, not your posture, to reach the handles."
  },
  {
    slug: "machine-incline-press",
    appId: "machine_incline_press",
    name: "Machine Incline Press",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/incline-machine-chest-press.mp4",
    posterUrl: "/video/exercises/incline-machine-chest-press-poster.webp",
    tagline: "A guided press aimed at your upper chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so handles line up with your upper chest, weight light.",
      "Sit back fully and grip the handles at shoulder width.",
      "Press up and forward until your arms are nearly straight.",
      "Lower slowly until your hands return beside your upper chest."
    ],
    mistakes: [
      "Keep your head and back against the pad",
      "Push through both palms evenly, together",
      "Stop just short of locking your elbows"
    ],
    setupNote: "Seat height matters most; handles start at upper-chest level."
  },
  {
    slug: "push-up",
    appId: "push_up",
    name: "Push-Up",
    group: "Chest",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/push-up.mp4",
    posterUrl: "/video/exercises/push-up-poster.webp",
    tagline: "The classic chest builder, no equipment needed",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Start in a plank with hands slightly wider than your shoulders.",
      "Keep your body straight from head to heels.",
      "Bend your elbows to lower your chest toward the floor.",
      "Push back up until your arms are straight."
    ],
    mistakes: [
      "Keep your hips level with your shoulders, no sagging",
      "Tuck your elbows to about 45 degrees, not flared",
      "Too hard? Raise your hands on a bench instead"
    ],
    setupNote: "Hands slightly wider than shoulders, fingers pointing forward."
  },
  {
    slug: "smith-machine-bench-press",
    appId: "smith_bench_press",
    name: "Smith Machine Bench Press",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-bench-press.mp4",
    posterUrl: "/video/exercises/smith-machine-bench-press-poster.webp",
    tagline: "Bench press on a guided bar path",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Center a flat bench so the bar lines up with mid-chest.",
      "Lie back, grip just wider than shoulders, and rotate the bar free.",
      "Lower the bar to your mid-chest with control.",
      "Press up until your arms are straight, then re-hook to finish."
    ],
    mistakes: [
      "Set the safety stops just below chest level",
      "Line up so the bar touches mid-chest, not your neck",
      "Keep your feet flat and planted on the floor"
    ],
    setupNote: "Always set the safety stops before your first rep."
  },
  {
    slug: "smith-machine-incline-bench-press",
    appId: "smith_incline_bench_press",
    name: "Smith Machine Incline Bench Press",
    group: "Chest",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-incline-bench-press.mp4",
    posterUrl: "/video/exercises/smith-machine-incline-bench-press-poster.webp",
    tagline: "A guided incline press for your upper chest",
    muscles: [
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set an incline bench to 30 degrees, centered under the bar.",
      "Lie back so the bar lines up with your upper chest.",
      "Rotate the bar free and lower it slowly to your upper chest.",
      "Press up until your arms are straight, then re-hook to finish."
    ],
    mistakes: [
      "Line the bar up with your upper chest before unhooking",
      "Set the safety stops just below chest level",
      "Start with an empty bar to learn the path"
    ],
    setupNote: "Bench at about 30 degrees; test the position with an empty bar."
  },
  {
    slug: "band-assisted-pull-up",
    appId: "band_assisted_pull_up",
    name: "Band Assisted Pull-Up",
    group: "Back",
    equipment: "Resistance Band",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/band-assisted-pull-up.mp4",
    posterUrl: "/video/exercises/band-assisted-pull-up-poster.webp",
    tagline: "Real pull-ups with a boost while you build strength",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Loop a thick band over the bar and pull it through itself.",
      "Put one foot in the band and grip the bar overhand.",
      "Pull your chest toward the bar, elbows driving down.",
      "Lower slowly until your arms are straight, then repeat."
    ],
    mistakes: [
      "Lower all the way down each rep",
      "Keep your body steady — no swinging",
      "Pick a thicker band if reps feel impossible"
    ],
    setupNote: "Thicker band means more help — start thicker than you think"
  },
  {
    slug: "barbell-row",
    appId: "barbell_row",
    name: "Barbell Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-bent-over-row.mp4",
    posterUrl: "/video/exercises/barbell-bent-over-row-poster.webp",
    tagline: "Builds a thick, strong back and better posture",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Load a light bar; hinge at your hips until your torso is nearly flat.",
      "Grip just outside your legs, back flat, chest up.",
      "Pull the bar to your lower ribs, squeezing your shoulder blades.",
      "Lower with control until your arms are straight."
    ],
    mistakes: [
      "Keep your back flat, never rounded",
      "Stay hinged — don't stand up as you pull",
      "Go lighter if you need momentum",
      "Pause briefly at the top"
    ],
    setupNote: "Start lighter than feels impressive — the hinge position comes first"
  },
  {
    slug: "barbell-shrugs",
    appId: "barbell_shrugs",
    name: "Barbell Shrugs",
    group: "Back",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-shrug.mp4",
    posterUrl: "/video/exercises/barbell-shrug-poster.webp",
    tagline: "The simplest way to build your traps",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a barbell at arm's length, hands just outside your thighs.",
      "Lift your shoulders straight up toward your ears.",
      "Pause one second at the top, then lower slowly."
    ],
    mistakes: [
      "Move straight up and down, not in circles",
      "Keep your arms relaxed and straight",
      "Hold the top for a full second"
    ],
    setupNote: "Take the bar from a rack, not the floor"
  },
  {
    slug: "behind-the-back-barbell-shrug",
    appId: "barbell_behind_back_shrug",
    name: "Behind-the-Back Barbell Shrug",
    group: "Back",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-behind-the-back-30-degree-shrug.mp4",
    posterUrl: "/video/exercises/barbell-behind-the-back-30-degree-shrug-poster.webp",
    tagline: "Trap shrug from a fresh angle",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light bar behind your thighs, palms facing back.",
      "Shrug your shoulders straight up as high as you can.",
      "Lower slowly until you feel your traps stretch."
    ],
    mistakes: [
      "Shrug straight up, not backward",
      "Let the bar brush lightly along your body",
      "Go lighter than your regular shrug"
    ],
    setupNote: "Set the bar in a rack behind you for easy pickup"
  },
  {
    slug: "cable-30-degree-shrug",
    appId: "cable_30_degree_shrug",
    name: "Cable 30-Degree Shrug",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-30-degree-shrug.mp4",
    posterUrl: "/video/exercises/cable-30-degree-shrug-poster.webp",
    tagline: "Shrugs angled to match your traps' pull",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley low, grab one handle, and step out a stride.",
      "Lean slightly away with a straight body so the cable is taut.",
      "Shrug your shoulder up along the cable's angle, then lower slowly.",
      "Finish your reps, then switch sides."
    ],
    mistakes: [
      "Follow the cable's angle, not straight up",
      "Keep your arm straight the whole time",
      "Lean from your ankles, not your waist"
    ],
    setupNote: "Low pulley plus a slight lean creates the 30-degree line"
  },
  {
    slug: "cable-pullover",
    appId: "cable_pullover",
    name: "Cable Pullover",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-rope-pullover.mp4",
    posterUrl: "/video/exercises/cable-rope-pullover-poster.webp",
    tagline: "Feel your lats work without tiring your arms",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "chest",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley high with a rope or bar; step back and hinge slightly.",
      "Start with arms up and elbows slightly bent, lats stretched.",
      "Sweep your arms down to your thighs in one smooth arc.",
      "Return slowly until you feel the stretch again."
    ],
    mistakes: [
      "Keep elbows slightly bent and locked in place",
      "Move only your arms — torso stays still",
      "Go light and chase the stretch, not the weight"
    ],
    setupNote: "High pulley, light weight — this one is about feel"
  },
  {
    slug: "chest-supported-row",
    appId: "chest_supported_row",
    name: "Chest-Supported Row",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/chest-supported-t-bar-row.mp4",
    posterUrl: "/video/exercises/chest-supported-t-bar-row-poster.webp",
    tagline: "Rowing with zero strain on your lower back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles line up with your lower chest.",
      "Press your chest into the pad and grab the handles.",
      "Pull back, squeezing your shoulder blades together.",
      "Return slowly until your arms are fully stretched."
    ],
    mistakes: [
      "Keep your chest glued to the pad",
      "Drive your elbows back, not up",
      "Let your arms fully straighten each rep"
    ],
    setupNote: "Seat height matters — handles should meet your lower chest"
  },
  {
    slug: "chin-up",
    appId: "chin_up",
    name: "Chin-Up",
    group: "Back",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/chin-ups.mp4",
    posterUrl: "/video/exercises/chin-ups-poster.webp",
    tagline: "Bodyweight classic for back and biceps",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Grip the bar underhand, hands shoulder-width, and hang with straight arms.",
      "Pull your chest toward the bar, elbows driving down.",
      "Get your chin over the bar, then lower slowly."
    ],
    mistakes: [
      "Start each rep from a full hang",
      "Keep your legs quiet — no kicking",
      "Lower slowly instead of dropping"
    ],
    setupNote: "Not there yet? Band-assisted pull-ups build the same strength"
  },
  {
    slug: "deadlift",
    appId: "deadlift",
    name: "Deadlift",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-deadlift.mp4",
    posterUrl: "/video/exercises/barbell-deadlift-poster.webp",
    tagline: "The fundamental lift: picking weight up safely",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Load light plates; stand with the bar over mid-foot, feet hip-width.",
      "Hinge down and grip just outside your legs, back flat, chest up.",
      "Push the floor away and stand tall, bar brushing your legs.",
      "Lower by hinging your hips back, keeping the bar close."
    ],
    mistakes: [
      "Flatten your back before you pull",
      "Keep the bar close — it should brush your legs",
      "Push through your legs first, don't yank with your back",
      "Reset your setup every rep"
    ],
    setupNote: "Learn the hinge with light plates before adding any real weight"
  },
  {
    slug: "dumbbell-pullover",
    appId: "dumbbell_pullover",
    name: "Dumbbell Pullover",
    group: "Back",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-pullover.mp4",
    posterUrl: "/video/exercises/barbell-pullover-poster.webp",
    tagline: "One arc that stretches and builds lats and chest",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a flat bench holding one light dumbbell over your chest.",
      "Lower the weight back behind your head, elbows slightly bent.",
      "Stop at a deep stretch, then pull back over your chest."
    ],
    mistakes: [
      "Go lighter — the stretch does the work",
      "Keep elbows slightly bent the whole time",
      "Shorten the range if your shoulders complain"
    ],
    setupNote: "Cup one end of the dumbbell with both palms underneath"
  },
  {
    slug: "dumbbell-row",
    appId: "dumbbell_row",
    name: "Dumbbell Row",
    group: "Back",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-row-bilateral.mp4",
    posterUrl: "/video/exercises/dumbbell-row-bilateral-poster.webp",
    tagline: "Builds your whole back with two dumbbells",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells at your sides, feet hip-width apart.",
      "Hinge at your hips until your torso leans well forward, back flat.",
      "Row both dumbbells to your hips, elbows brushing your sides.",
      "Lower slowly until your arms hang straight."
    ],
    mistakes: [
      "Keep your back flat, never rounded",
      "Pull elbows back, not out wide",
      "Stay hinged — don't stand up as you pull"
    ],
    setupNote: "Start light — holding the hinge is half the work"
  },
  {
    slug: "dumbbell-shrugs",
    appId: "dumbbell_shrugs",
    name: "Dumbbell Shrugs",
    group: "Back",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-shrug.mp4",
    posterUrl: "/video/exercises/dumbbell-shrug-poster.webp",
    tagline: "Easy trap builder with even left-right effort",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Stand tall with a dumbbell in each hand at your sides.",
      "Shrug your shoulders straight up toward your ears.",
      "Pause at the top, then lower all the way down slowly."
    ],
    mistakes: [
      "Shrug up and down, not in circles",
      "Keep arms straight — don't curl the weights",
      "Stand tall with no forward lean"
    ],
    setupNote: "Choose a weight you can pause at the top with"
  },
  {
    slug: "face-pull",
    appId: "face_pull",
    name: "Face Pull",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-face-pulls.mp4",
    posterUrl: "/video/exercises/machine-face-pulls-poster.webp",
    tagline: "Small move, big payoff for posture",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set a rope attachment at face height and grab both ends.",
      "Step back until the cable is taut, arms straight.",
      "Pull the rope toward your face, elbows high and wide.",
      "Pause with hands beside your ears, then return slowly."
    ],
    mistakes: [
      "Go light — this should never feel heavy",
      "Pull to your face, not your chest",
      "Keep elbows level with your shoulders"
    ],
    setupNote: "Lighter than you think — quality beats load here"
  },
  {
    slug: "hammer-strength-iso-lateral-row",
    appId: "hammer_iso_row",
    name: "Hammer Strength Iso-Lateral Row",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/hammer-strength-iso-lateral-row.mp4",
    posterUrl: "/video/exercises/hammer-strength-iso-lateral-row-poster.webp",
    tagline: "Guided row that's easy to learn, hard to cheat",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Load light plates and set the seat so your chest meets the pad.",
      "Grab the handles and pull back, elbows close to your body.",
      "Squeeze your shoulder blades at the back, then return slowly.",
      "Try one arm at a time to even out strength gaps."
    ],
    mistakes: [
      "Keep your chest on the pad the whole set",
      "Pull with your elbows, not your hands",
      "Let your arms stretch fully forward each rep"
    ],
    setupNote: "Each side loads separately — plate both arms evenly"
  },
  {
    slug: "inverted-row",
    appId: "inverted_row",
    name: "Inverted Row",
    group: "Back",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/inverted-row.mp4",
    posterUrl: "/video/exercises/inverted-row-poster.webp",
    tagline: "Builds your back and arms using just your bodyweight",
    muscles: [
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a bar at hip height and lie underneath it.",
      "Grab the bar, arms straight, body in one straight line.",
      "Pull your chest to the bar, squeezing your shoulder blades.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Keep hips lifted in line with your shoulders",
      "Pull your chest to the bar, not your chin",
      "Lower with control instead of dropping down"
    ],
    setupNote: "The higher the bar, the easier the row"
  },
  {
    slug: "kettlebell-gorilla-row",
    appId: "kettlebell_gorilla_row",
    name: "Kettlebell Gorilla Row",
    group: "Back",
    equipment: "Kettlebell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-gorilla-row.mp4",
    posterUrl: "/video/exercises/kettlebell-gorilla-row-poster.webp",
    tagline: "Rows each side while your core fights to stay square",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Place two kettlebells between your feet, push hips back, bend forward.",
      "Grip both handles with a flat back, chest over the bells.",
      "Row one bell to your hip while pressing down on the other.",
      "Lower it, then row the other side."
    ],
    mistakes: [
      "Keep your back flat from head to hips",
      "Keep hips still — no twisting as you pull",
      "Lean on the resting bell for balance"
    ],
    setupNote: "You stay bent over the whole set — build hip strength first"
  },
  {
    slug: "kettlebell-row",
    appId: "kettlebell_row",
    name: "Kettlebell Row",
    group: "Back",
    equipment: "Kettlebell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-row.mp4",
    posterUrl: "/video/exercises/kettlebell-row-poster.webp",
    tagline: "A simple bent-over pull for your whole back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light kettlebell in each hand, feet hip-width apart.",
      "Push your hips back and lean forward, back flat.",
      "Row both bells to your hips, elbows brushing your sides.",
      "Lower slowly until your arms hang straight."
    ],
    mistakes: [
      "Bend from your hips, not your waist",
      "Pull elbows back, not out wide",
      "Look at the floor ahead to keep your neck relaxed"
    ],
    setupNote: "Start light — form beats weight on rows"
  },
  {
    slug: "lat-pulldown",
    appId: "lat_pulldown",
    name: "Lat Pulldown",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/lat-pulldown.mp4",
    posterUrl: "/video/exercises/lat-pulldown-poster.webp",
    tagline: "Builds a wider back — no pull-ups required",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a light weight and set the thigh pad snug.",
      "Grip the bar wider than your shoulders and sit tall.",
      "Pull the bar down to your upper chest, elbows driving down.",
      "Let the bar rise slowly until your arms straighten."
    ],
    mistakes: [
      "Pull with your elbows, not your hands",
      "Lean back only slightly, staying tall",
      "Control the weight up — don't let it yank you"
    ],
    setupNote: "Thigh pad snug enough to hold you down"
  },
  {
    slug: "machine-assisted-pull-up",
    appId: "machine_assisted_pull_up",
    name: "Machine Assisted Pull-Up",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-assisted-pull-up.mp4",
    posterUrl: "/video/exercises/machine-assisted-pull-up-poster.webp",
    tagline: "Real pull-up practice with the machine lifting part of you",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a high assist weight — heavier stack means more help.",
      "Kneel on the pad and grip the handles overhead.",
      "Pull up until your chin passes your hands.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Add assist weight if reps feel like a struggle",
      "Lower all the way down every rep",
      "Stay tall and still — no swinging"
    ],
    setupNote: "On this machine, more weight makes it easier"
  },
  {
    slug: "machine-back-extension",
    appId: "machine_back_extension",
    name: "Machine Back Extension",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-45-degree-back-extension.mp4",
    posterUrl: "/video/exercises/machine-45-degree-back-extension-poster.webp",
    tagline: "Gently strengthens your lower back",
    muscles: [
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Choose a light weight and sit with the pad on your upper back.",
      "Plant your feet and cross your arms over your chest.",
      "Lean back smoothly until your body is straight.",
      "Return forward slowly with control."
    ],
    mistakes: [
      "Move smoothly — no jerking backward",
      "Stop once your body is straight, not arched",
      "Breathe out as you press back"
    ],
    setupNote: "Light weight first — your lower back likes slow progress"
  },
  {
    slug: "machine-lat-pulldown",
    appId: "machine_lat_pulldown",
    name: "Machine Lat Pulldown",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-pulldown.mp4",
    posterUrl: "/video/exercises/machine-pulldown-poster.webp",
    tagline: "The friendliest way to learn the pulldown",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles are just within reach, weight light.",
      "Grip the handles with your arms fully stretched overhead.",
      "Pull the handles down to shoulder level, sitting tall.",
      "Let them rise slowly until your arms straighten."
    ],
    mistakes: [
      "Sit tall instead of hunching forward",
      "Drive your elbows down toward your pockets",
      "Let your arms fully stretch at the top"
    ],
    setupNote: "The fixed path guides you — ideal first back machine"
  },
  {
    slug: "machine-lat-pullover",
    appId: "machine_lat_pullover",
    name: "Machine Lat Pullover",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-lat-pullover.mp4",
    posterUrl: "/video/exercises/machine-lat-pullover-poster.webp",
    tagline: "Works your lats through a big overhead stretch",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so your shoulders line up with the pivot.",
      "Grip the bar overhead and press your back into the pad.",
      "Pull the bar down in an arc toward your thighs.",
      "Return overhead slowly, feeling the stretch along your sides."
    ],
    mistakes: [
      "Keep your back pressed into the pad",
      "Pull from your armpits, not your hands",
      "Move slowly through the top stretch"
    ],
    setupNote: "Shoulders level with the machine's pivot point"
  },
  {
    slug: "machine-row",
    appId: "machine_row",
    name: "Machine Row",
    group: "Back",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-neutral-row.mp4",
    posterUrl: "/video/exercises/machine-neutral-row-poster.webp",
    tagline: "Seated, supported rowing for a stronger upper back",
    muscles: [
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set the chest pad so you can just reach the handles.",
      "Sit tall with your chest resting on the pad.",
      "Pull the handles to your ribs, squeezing your shoulder blades.",
      "Let your arms stretch fully forward with control."
    ],
    mistakes: [
      "Keep your chest on the pad the whole time",
      "Squeeze your shoulder blades at the back of each pull",
      "Let your arms straighten fully between reps"
    ],
    setupNote: "Pad distance sets your stretch — arms almost straight at reach"
  },
  {
    slug: "meadows-row",
    appId: "meadows_row",
    name: "Meadows Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/meadows-row.mp4",
    posterUrl: "/video/exercises/meadows-row-poster.webp",
    tagline: "A one-arm barbell row that loads each side hard",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Wedge one end of a barbell into a corner or landmine.",
      "Stand sideways by the plates, push hips back, grip the bar's end.",
      "Row your elbow up and back toward the ceiling.",
      "Lower slowly until your arm fully stretches."
    ],
    mistakes: [
      "Brace your free forearm on your thigh",
      "Keep your hips square — no twisting up",
      "Use straps if the thick grip gives out"
    ],
    setupNote: "Demands a solid hinge and strong grip — start with small plates"
  },
  {
    slug: "neutral-grip-pull-up",
    appId: "neutral_grip_pull_up",
    name: "Neutral-Grip Pull-Up",
    group: "Back",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/neutral-grip-pull-up.mp4",
    posterUrl: "/video/exercises/neutral-grip-pull-up-poster.webp",
    tagline: "A shoulder-friendly pull-up on parallel handles",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Grip the parallel handles, palms facing each other, and hang.",
      "Pull up until your chin passes your hands.",
      "Pause briefly at the top.",
      "Lower slowly to a full hang."
    ],
    mistakes: [
      "Start every rep from a full hang",
      "Keep your legs quiet — no kicking",
      "Lower slowly; that half builds strength too"
    ],
    setupNote: "Lifts your full bodyweight — use the assisted machine until ready"
  },
  {
    slug: "one-arm-dumbbell-row",
    appId: "one_arm_db_row",
    name: "One-Arm Dumbbell Row",
    group: "Back",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-single-arm-row.mp4",
    posterUrl: "/video/exercises/dumbbell-single-arm-row-poster.webp",
    tagline: "Classic single-arm row with built-in support",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Place one knee and hand on a bench, dumbbell in the other.",
      "Flatten your back and let the dumbbell hang straight down.",
      "Row the dumbbell to your hip, elbow brushing your side.",
      "Lower slowly until your arm fully stretches."
    ],
    mistakes: [
      "Keep your back flat like a tabletop",
      "Pull toward your hip, not your shoulder",
      "Keep shoulders square — don't rotate open"
    ],
    setupNote: "Bench height should let the dumbbell hang freely"
  },
  {
    slug: "pendlay-row",
    appId: "pendlay_row",
    name: "Pendlay Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/pendlay-row.mp4",
    posterUrl: "/video/exercises/pendlay-row-poster.webp",
    tagline: "Powerful barbell rows from a dead stop every rep",
    muscles: [
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Load a barbell on the floor and bend until your torso is flat.",
      "Grip just outside your knees, back flat, arms straight.",
      "Pull the bar quickly to your lower chest.",
      "Set it back on the floor between reps."
    ],
    mistakes: [
      "Keep your torso level — no heaving upright",
      "Let the bar rest on the floor every rep",
      "Keep your back flat, never rounded"
    ],
    setupNote: "Strict and demanding — master regular barbell rows first"
  },
  {
    slug: "pull-up",
    appId: "pull_up",
    name: "Pull-Up",
    group: "Back",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/pull-ups.mp4",
    posterUrl: "/video/exercises/pull-ups-poster.webp",
    tagline: "The classic test of upper-body pulling strength",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Grip the bar slightly wider than shoulders, palms facing away.",
      "Hang with straight arms, then pull your chin over the bar.",
      "Lower slowly to a full hang."
    ],
    mistakes: [
      "Start from a full hang each rep",
      "Keep your body steady — avoid swinging",
      "Lead with your chest, not your chin"
    ],
    setupNote: "Not there yet? The assisted machine builds the same movement"
  },
  {
    slug: "rack-pull",
    appId: "rack_pull",
    name: "Rack Pull",
    group: "Back",
    equipment: "Barbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-rack-pull.mp4",
    posterUrl: "/video/exercises/barbell-rack-pull-poster.webp",
    tagline: "Builds a strong upper back with heavy partial deadlifts",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar on rack pins just below knee height; load moderately.",
      "Grip just outside your legs, flatten your back, brace your core.",
      "Stand up by driving your hips forward until fully upright.",
      "Lower the bar to the pins under control."
    ],
    mistakes: [
      "Keep your back flat, never rounded",
      "Keep the bar dragging lightly along your thighs",
      "Squeeze your glutes at the top instead of leaning back",
      "Add weight slowly, even though the short range feels easy"
    ],
    setupNote: "Master the full deadlift first; start lighter than you think"
  },
  {
    slug: "reverse-hyperextension",
    appId: "reverse_hyperextension",
    name: "Reverse Hyperextension",
    group: "Back",
    equipment: "Machine",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/reverse-hyperextension.mp4",
    posterUrl: "/video/exercises/reverse-hyperextension-poster.webp",
    tagline: "Strengthens glutes and lower back without loading your spine",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Lie chest-down on the pad, hips at the edge, gripping the handles.",
      "Hook your feet into the strap or roller, legs hanging straight.",
      "Raise your legs to body height by squeezing your glutes.",
      "Lower slowly without letting your legs swing."
    ],
    mistakes: [
      "Lift with your glutes, not with momentum",
      "Stop at body height instead of arching higher",
      "Lower slowly rather than dropping your legs"
    ],
    setupNote: "Hips right at the pad's edge so your legs swing freely"
  },
  {
    slug: "seal-row",
    appId: "seal_row",
    name: "Seal Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/seal-row.mp4",
    posterUrl: "/video/exercises/seal-row-poster.webp",
    tagline: "Strict rowing with zero cheating from your lower back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Raise a flat bench on blocks and lie chest-down, barbell underneath.",
      "Grab the bar at shoulder width, arms hanging straight.",
      "Pull the bar to the bench, squeezing your shoulder blades together.",
      "Lower until your arms are fully straight."
    ],
    mistakes: [
      "Keep your chest glued to the bench",
      "Pull with your elbows, not your hands",
      "Lower all the way down for a full stretch"
    ],
    setupNote: "Bench must be high enough for the plates to clear the floor"
  },
  {
    slug: "seated-cable-row",
    appId: "seated_cable_row",
    name: "Seated Cable Row",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-seated-cable-row.mp4",
    posterUrl: "/video/exercises/machine-seated-cable-row-poster.webp",
    tagline: "A smooth, beginner-friendly way to build a thicker back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Sit at the station, feet on the plates, with a light weight.",
      "Grab the handle and sit tall, knees slightly bent.",
      "Pull the handle to your stomach, elbows brushing your sides.",
      "Let your arms straighten slowly, keeping your back upright."
    ],
    mistakes: [
      "Sit tall instead of leaning far back",
      "Pull with your elbows, not your hands",
      "Let the weight stretch your arms fully forward",
      "Keep your shoulders down, away from your ears"
    ],
    setupNote: "Pick a weight you can pull without rocking backward"
  },
  {
    slug: "smith-machine-bent-over-row",
    appId: "smith_bent_over_row",
    name: "Smith Machine Bent-Over Row",
    group: "Back",
    equipment: "Machine",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-bent-over-row.mp4",
    posterUrl: "/video/exercises/smith-machine-bent-over-row-poster.webp",
    tagline: "Rows on a fixed bar path for extra stability",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the Smith bar just below knee height with light plates.",
      "Hinge at your hips, grip shoulder-width, and twist the bar free.",
      "Pull the bar to your lower ribs, elbows tucked.",
      "Lower until your arms straighten, keeping your hinge."
    ],
    mistakes: [
      "Keep your back flat the whole set",
      "Stay hinged; don't stand up as you pull",
      "Squeeze your shoulder blades together at the top"
    ],
    setupNote: "The hooks re-catch easily — rack the bar anytime you need."
  },
  {
    slug: "straight-arm-pulldown",
    appId: "straight_arm_pulldown",
    name: "Straight-Arm Pulldown",
    group: "Back",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/straight-arm-lat-pulldown.mp4",
    posterUrl: "/video/exercises/straight-arm-lat-pulldown-poster.webp",
    tagline: "Isolates your lats so you feel them working",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley high, attach a straight bar, choose a light weight.",
      "Step back, hinge slightly, arms almost straight, hands shoulder-width.",
      "Sweep the bar down to your thighs, elbows staying still.",
      "Let it rise slowly until you feel a stretch."
    ],
    mistakes: [
      "Keep a tiny elbow bend, locked in place",
      "Move only your arms, not your torso",
      "Go lighter if your triceps take over"
    ],
    setupNote: "Light weight — this is a stretch-and-squeeze move, not a heavy one."
  },
  {
    slug: "t-bar-row",
    appId: "tbar_row",
    name: "T-Bar Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/landmine-t-bar-rows.mp4",
    posterUrl: "/video/exercises/landmine-t-bar-rows-poster.webp",
    tagline: "Builds back thickness with a stable, easy-to-learn row",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Load one small plate, straddle the bar, and grab the handles.",
      "Hinge forward with a flat back, chest over the handles.",
      "Pull the handles to your chest, squeezing your shoulder blades.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Keep your back flat as you row",
      "Stay bent over; don't stand up with the weight",
      "Pull with your elbows, not your hands"
    ],
    setupNote: "Smaller plates let the bar travel further each rep."
  },
  {
    slug: "trap-bar-deadlift",
    appId: "trap_bar_deadlift",
    name: "Trap Bar Deadlift",
    group: "Back",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/trap-bar-deadlift.mp4",
    posterUrl: "/video/exercises/trap-bar-deadlift-poster.webp",
    tagline: "The friendliest way to learn heavy lifting off the floor",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Stand inside the trap bar, feet hip-width, with light plates loaded.",
      "Bend down and grip the handles, chest up, back flat.",
      "Stand up by pushing the floor away, hips and shoulders together.",
      "Lower it back down with the same flat back."
    ],
    mistakes: [
      "Keep your chest up as you lift",
      "Push through your whole foot, not your toes",
      "Stand tall at the top without leaning back",
      "Lower with control instead of dropping it"
    ],
    setupNote: "Stand in the exact middle so the bar stays balanced."
  },
  {
    slug: "trap-bar-shrug",
    appId: "trap_bar_shrug",
    name: "Trap Bar Shrug",
    group: "Back",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/trap-bar-shrug.mp4",
    posterUrl: "/video/exercises/trap-bar-shrug-poster.webp",
    tagline: "Builds your traps with a comfortable neutral grip",
    muscles: [
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Stand inside a lightly loaded trap bar and lift to standing.",
      "Shrug your shoulders straight up toward your ears.",
      "Pause briefly at the top, then lower slowly."
    ],
    mistakes: [
      "Shrug straight up, not in circles",
      "Keep your arms straight; don't bend your elbows",
      "Pause at the top instead of bouncing"
    ],
    setupNote: "Neutral handles keep the bar from scraping your thighs."
  },
  {
    slug: "wide-grip-pull-up",
    appId: "wide_grip_pull_up",
    name: "Wide-Grip Pull-Up",
    group: "Back",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/wide-grip-pull-up.mp4",
    posterUrl: "/video/exercises/wide-grip-pull-up-poster.webp",
    tagline: "The classic move for a wider back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Grab the bar wider than your shoulders, palms facing away.",
      "Hang with straight arms, then pull your shoulders down slightly.",
      "Pull your chin over the bar, leading with your chest.",
      "Lower slowly to a full hang."
    ],
    mistakes: [
      "Lower all the way down each rep",
      "Lead with your chest, not your chin",
      "Keep your legs still; no kicking",
      "Start each pull by drawing your shoulders down"
    ],
    setupNote: "Use a band or assisted machine if full reps aren't there yet."
  },
  {
    slug: "yates-row",
    appId: "yates_row",
    name: "Yates Row",
    group: "Back",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/yates-row.mp4",
    posterUrl: "/video/exercises/yates-row-poster.webp",
    tagline: "An upright underhand row that spares your lower back",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light barbell underhand, hands shoulder-width, standing tall.",
      "Hinge forward just slightly — about thirty degrees — back flat.",
      "Pull the bar to your belly button, elbows tight.",
      "Lower until your arms straighten, keeping the lean."
    ],
    mistakes: [
      "Keep the small lean the same every rep",
      "Pull to your belly, not your chest",
      "Keep your wrists straight in the underhand grip"
    ],
    setupNote: "Underhand grip loads your biceps — start lighter than overhand rows."
  },
  {
    slug: "arnold-press",
    appId: "arnold_press",
    name: "Arnold Press",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/arnold-press.mp4",
    posterUrl: "/video/exercises/arnold-press-poster.webp",
    tagline: "Rotating press that works every side of your shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on an upright bench, light dumbbells at chin height, palms facing you",
      "Press up while rotating your palms to face forward",
      "Finish with arms straight overhead, palms away from you",
      "Lower and rotate back to the start with control"
    ],
    mistakes: [
      "Rotate smoothly through the whole press, not just at the top",
      "Keep the weight light — the rotation is the point",
      "Keep your lower back against the bench"
    ],
    setupNote: "Go lighter than your usual shoulder press weight"
  },
  {
    slug: "band-external-rotation",
    appId: "band_external_rotation",
    name: "Band External Rotation",
    group: "Shoulders",
    equipment: "Resistance Band",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/band-external-rotation.mp4",
    posterUrl: "/video/exercises/band-external-rotation-poster.webp",
    tagline: "Gentle rotator cuff work for healthy shoulders",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Anchor a light band at elbow height and stand side-on to it",
      "Hold the band with your far hand, elbow tucked to your side",
      "Rotate your forearm outward, keeping your elbow pinned",
      "Return slowly to the start"
    ],
    mistakes: [
      "Keep your elbow glued to your ribs",
      "Move slowly — this is not a strength contest",
      "Keep your wrist straight and rotate from the shoulder"
    ],
    setupNote: "Use the lightest band available"
  },
  {
    slug: "behind-the-neck-press",
    appId: "behind_neck_press",
    name: "Behind-the-Neck Press",
    group: "Shoulders",
    equipment: "Barbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/behind-the-neck-press.mp4",
    posterUrl: "/video/exercises/behind-the-neck-press-poster.webp",
    tagline: "Overhead press from behind the head — demands mobile shoulders",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set a rack at shoulder height and load an empty or light bar",
      "Grip wide and rest the bar gently across your upper traps",
      "Press straight up until your arms lock out overhead",
      "Lower with control to just behind your head"
    ],
    mistakes: [
      "Stop the descent at ear level if your shoulders feel tight",
      "Keep your ribs down — don't arch your lower back",
      "Press straight up, directly over your ears"
    ],
    setupNote: "Skip this if overhead mobility is limited — it needs very flexible shoulders"
  },
  {
    slug: "cable-external-rotation",
    appId: "cable_external_rotation",
    name: "Cable External Rotation",
    group: "Shoulders",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-external-rotation.mp4",
    posterUrl: "/video/exercises/cable-external-rotation-poster.webp",
    tagline: "Cable version of the rotator cuff essential",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley to elbow height with a very light weight",
      "Stand side-on, grab the handle with your far hand, elbow tucked",
      "Rotate your forearm away from the machine, elbow pinned",
      "Return slowly against the cable's pull"
    ],
    mistakes: [
      "Keep your elbow tight to your side throughout",
      "Pick a weight that feels almost too easy",
      "Keep your torso still — only the forearm moves"
    ],
    setupNote: "Elbow-height pulley, lightest pin on the stack"
  },
  {
    slug: "cable-front-raise",
    appId: "cable_front_raise",
    name: "Cable Front Raise",
    group: "Shoulders",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-front-raise.mp4",
    posterUrl: "/video/exercises/cable-front-raise-poster.webp",
    tagline: "Smooth constant tension for the front of your shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "secondary"
      },
      {
        muscle: "chest",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley to the lowest position and face away from it",
      "Hold the handle at your thigh, arm nearly straight",
      "Raise your arm forward to shoulder height",
      "Lower slowly back to your thigh"
    ],
    mistakes: [
      "Stop at shoulder height — no higher",
      "Raise with your shoulder, not a body lean",
      "Lower just as slowly as you lift"
    ],
    setupNote: "Face away with the cable running between your legs"
  },
  {
    slug: "cable-lateral-raise",
    appId: "cable_lateral_raise",
    name: "Cable Lateral Raise",
    group: "Shoulders",
    equipment: "Cable",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/leaning-cable-lateral-raise.mp4",
    posterUrl: "/video/exercises/leaning-cable-lateral-raise-poster.webp",
    tagline: "Constant-tension raise for wider-looking shoulders",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley to its lowest point and stand side-on, light weight",
      "Grab the handle with your outside hand, cable across your body",
      "Raise your arm out to the side to shoulder height",
      "Lower slowly, keeping tension in the cable"
    ],
    mistakes: [
      "Lead with your elbow, not your hand",
      "Keep a soft bend in your elbow the whole set",
      "Stay upright — no leaning into the raise"
    ],
    setupNote: "Lowest pulley setting, lighter weight than dumbbell raises"
  },
  {
    slug: "cable-rear-delt-fly",
    appId: "cable_rear_delt_fly",
    name: "Cable Rear Delt Fly",
    group: "Shoulders",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-rear-delt-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-rear-delt-fly-poster.webp",
    tagline: "Targets the often-forgotten back of your shoulders",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set two pulleys to face height, grab each handle with the opposite hand",
      "Step back with your arms crossed in front of you",
      "Pull your arms wide apart until they point straight out sideways",
      "Return slowly, letting your arms cross again"
    ],
    mistakes: [
      "Keep arms nearly straight — pull from the shoulders, not the elbows",
      "Stay tall — don't shrug as you pull",
      "Use less weight than you think you need"
    ],
    setupNote: "Both pulleys at face height, light weight each side"
  },
  {
    slug: "cable-shoulder-press",
    appId: "cable_shoulder_press",
    name: "Cable Shoulder Press",
    group: "Shoulders",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-overhead-press.mp4",
    posterUrl: "/video/exercises/cable-overhead-press-poster.webp",
    tagline: "Beginner-friendly press with smooth, even resistance",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to the lowest position and grab a handle each",
      "Bring the handles to shoulder height, palms facing forward",
      "Press both handles straight up until your arms are extended",
      "Lower slowly back to shoulder height"
    ],
    mistakes: [
      "Keep your ribs down and core braced",
      "Press up, not forward",
      "Lower all the way to shoulder height each rep"
    ],
    setupNote: "Lowest pulley setting on both sides; start light"
  },
  {
    slug: "cuban-press",
    appId: "cuban_press",
    name: "Cuban Press",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/cuban-press.mp4",
    posterUrl: "/video/exercises/cuban-press-poster.webp",
    tagline: "Row, rotate, press — one move for shoulder health",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding very light dumbbells in front of your thighs",
      "Row them up to chest height, elbows out wide",
      "Rotate your forearms up until knuckles point at the ceiling",
      "Press overhead, then reverse each stage back down"
    ],
    mistakes: [
      "Pause briefly at each stage — no rushing",
      "Go very light; the rotation is the hard part",
      "Keep your elbows at shoulder height while you rotate"
    ],
    setupNote: "Grab the lightest dumbbells on the rack — seriously"
  },
  {
    slug: "dumbbell-shoulder-press",
    appId: "dumbbell_shoulder_press",
    name: "Dumbbell Shoulder Press",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-seated-overhead-press.mp4",
    posterUrl: "/video/exercises/dumbbell-seated-overhead-press-poster.webp",
    tagline: "The classic move for building stronger shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on an upright bench, dumbbells at shoulder height, palms facing forward",
      "Press both dumbbells up until your arms are straight",
      "Lower slowly back to shoulder height"
    ],
    mistakes: [
      "Keep your back against the pad",
      "Lower all the way to shoulder height each rep",
      "Press up in a straight line, not out wide"
    ],
    setupNote: "Set the bench just short of fully upright"
  },
  {
    slug: "front-raise",
    appId: "front_raise",
    name: "Front Raise",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-front-raise.mp4",
    posterUrl: "/video/exercises/dumbbell-front-raise-poster.webp",
    tagline: "Simple lift for the front of your shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "secondary"
      },
      {
        muscle: "chest",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding light dumbbells resting against your thighs",
      "Raise one or both arms forward to shoulder height",
      "Pause briefly, then lower slowly"
    ],
    mistakes: [
      "Stop at shoulder height",
      "Lift without swinging or leaning back",
      "Keep a slight bend in your elbows"
    ],
    setupNote: "Go lighter than you expect — form beats load here"
  },
  {
    slug: "kettlebell-push-press",
    appId: "kettlebell_push_press",
    name: "Kettlebell Push Press",
    group: "Shoulders",
    equipment: "Kettlebell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-push-press.mp4",
    posterUrl: "/video/exercises/kettlebell-push-press-poster.webp",
    tagline: "Use your legs to drive weight overhead",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      }
    ],
    steps: [
      "Stand with a kettlebell racked at your shoulder, elbow tucked",
      "Dip a few inches by bending your knees",
      "Drive up with your legs and press the bell overhead",
      "Lower to the rack position; switch arms after your reps"
    ],
    mistakes: [
      "Dip straight down, not forward",
      "Let your legs start the press — that's the point",
      "Finish with your arm locked out by your ear"
    ],
    setupNote: "Start light and get comfortable in the rack position first"
  },
  {
    slug: "lateral-raise",
    appId: "lateral_raise",
    name: "Lateral Raise",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-lateral-raise.mp4",
    posterUrl: "/video/exercises/dumbbell-lateral-raise-poster.webp",
    tagline: "The go-to move for wider shoulders",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding light dumbbells at your sides, slight bend in the elbows",
      "Raise your arms out to the sides to shoulder height",
      "Pause for a second at the top",
      "Lower slowly back to your sides"
    ],
    mistakes: [
      "Lead with your elbows, not your hands",
      "Keep the weights light and the reps smooth",
      "Stop at shoulder height — higher shifts work to your traps"
    ],
    setupNote: "Choose dumbbells you can lift without swinging"
  },
  {
    slug: "machine-lateral-raise",
    appId: "machine_lateral_raise",
    name: "Machine Lateral Raise",
    group: "Shoulders",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-lateral-raise.mp4",
    posterUrl: "/video/exercises/machine-lateral-raise-poster.webp",
    tagline: "Guided side raise — great for learning the movement",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the pads sit just above your elbows",
      "Sit tall with arms under the pads, hands resting lightly",
      "Raise your elbows out to shoulder height",
      "Lower slowly until the weight almost touches the stack"
    ],
    mistakes: [
      "Push with your elbows, not your hands",
      "Stop at shoulder height",
      "Keep your back against the pad"
    ],
    setupNote: "Adjust seat height first — pads should sit just above your elbows"
  },
  {
    slug: "machine-shoulder-press",
    appId: "machine_shoulder_press",
    name: "Machine Shoulder Press",
    group: "Shoulders",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-front-military-press.mp4",
    posterUrl: "/video/exercises/machine-front-military-press-poster.webp",
    tagline: "Press overhead with the machine guiding the path",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so the handles sit at shoulder height, pick a light weight",
      "Grip the handles and press up until your arms are almost straight",
      "Lower slowly back to shoulder height and repeat"
    ],
    mistakes: [
      "Keep your back against the pad",
      "Stop just short of locking your elbows",
      "Lower with control, not a drop"
    ],
    setupNote: "Seat height: handles level with your shoulders"
  },
  {
    slug: "overhead-press",
    appId: "overhead_press",
    name: "Overhead Press",
    group: "Shoulders",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-overhead-press.mp4",
    posterUrl: "/video/exercises/barbell-overhead-press-poster.webp",
    tagline: "The classic standing barbell press for strong shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar at upper-chest height in a rack, start with just the bar",
      "Grip just outside your shoulders, step back, feet hip-width",
      "Squeeze your glutes and press the bar straight up overhead",
      "Lower slowly to your collarbone and repeat"
    ],
    mistakes: [
      "Tuck your chin so the bar travels straight",
      "Squeeze your glutes to stop lower-back arching",
      "Keep wrists stacked over your elbows"
    ],
    setupNote: "Start with an empty bar to learn the path"
  },
  {
    slug: "plate-front-raise",
    appId: "plate_front_raise",
    name: "Plate Front Raise",
    group: "Shoulders",
    equipment: "Other",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/plate-front-raise.mp4",
    posterUrl: "/video/exercises/plate-front-raise-poster.webp",
    tagline: "Simple front-shoulder builder using a single plate",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "secondary"
      },
      {
        muscle: "chest",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light plate at both sides, arms hanging in front of you",
      "Raise the plate to shoulder height, arms slightly bent",
      "Lower slowly and repeat without swinging"
    ],
    mistakes: [
      "Pick a plate you can lift without leaning back",
      "Lift with your shoulders, not a body swing",
      "Lower for two slow counts"
    ],
    setupNote: "A 10 lb plate is plenty to start"
  },
  {
    slug: "reverse-fly",
    appId: "reverse_fly",
    name: "Reverse Fly",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-laying-reverse-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-laying-reverse-fly-poster.webp",
    tagline: "Targets the small muscles on the back of shoulders",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Grab light dumbbells and hinge forward until your chest faces the floor",
      "Let arms hang, then raise them out wide like wings",
      "Pause briefly at the top, then lower slowly"
    ],
    mistakes: [
      "Keep a soft bend in your elbows",
      "Lead with your elbows, not your hands",
      "Stay hinged; don't stand up as you lift"
    ],
    setupNote: "Lighter than you think — these muscles are small"
  },
  {
    slug: "reverse-machine-fly",
    appId: "reverse_machine_fly",
    name: "Reverse Machine Fly",
    group: "Shoulders",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/reverse-pec-deck.mp4",
    posterUrl: "/video/exercises/reverse-pec-deck-poster.webp",
    tagline: "Rear-shoulder work with the machine holding you steady",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the handles to the rear-fly position and sit facing the pad",
      "Grab the handles and sweep your arms back in a wide arc",
      "Squeeze your shoulder blades, then return slowly"
    ],
    mistakes: [
      "Adjust the seat so handles sit at shoulder height",
      "Keep your chest on the pad the whole set",
      "Open only until arms line up with your shoulders"
    ],
    setupNote: "Same machine as chest fly — flip the handles back"
  },
  {
    slug: "seated-rear-delt-fly",
    appId: "db_seated_rear_delt_fly",
    name: "Seated Rear Delt Fly",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-seated-rear-delt-fly.mp4",
    posterUrl: "/video/exercises/dumbbell-seated-rear-delt-fly-poster.webp",
    tagline: "Rear-shoulder fly done seated for extra stability",
    muscles: [
      {
        muscle: "rear-delts",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a bench end with light dumbbells, lean chest toward knees",
      "Raise the dumbbells out wide until arms reach shoulder height",
      "Lower slowly, keeping your chest close to your thighs"
    ],
    mistakes: [
      "Keep your chest low against your thighs",
      "Raise out to the sides, not behind you",
      "Choose a weight you can move without bouncing"
    ],
    setupNote: "Sitting takes your lower back out of it"
  },
  {
    slug: "single-arm-dumbbell-overhead-press",
    appId: "single_arm_db_ohp",
    name: "Single-Arm Dumbbell Overhead Press",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/single-arm-dumbbell-overhead-press.mp4",
    posterUrl: "/video/exercises/single-arm-dumbbell-overhead-press-poster.webp",
    tagline: "One-arm press that also trains your core",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Stand with feet hip-width, hold one light dumbbell at your shoulder",
      "Brace your core and press the dumbbell straight overhead",
      "Lower with control back to your shoulder",
      "Finish your reps, then switch arms"
    ],
    mistakes: [
      "Stay tall — don't lean away from the weight",
      "Keep your ribs down as you press",
      "Finish with your arm beside your ear"
    ],
    setupNote: "Start lighter than your two-arm press weight"
  },
  {
    slug: "single-arm-landmine-press",
    appId: "single_arm_landmine_press",
    name: "Single-Arm Landmine Press",
    group: "Shoulders",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/single-arm-landmine-press.mp4",
    posterUrl: "/video/exercises/single-arm-landmine-press-poster.webp",
    tagline: "Press at an angle — easier on the shoulders",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Wedge a barbell into a landmine or corner, load it light",
      "Stand staggered, hold the bar end at your shoulder",
      "Press up and slightly forward until your arm is straight",
      "Lower slowly to your shoulder; switch sides after your reps"
    ],
    mistakes: [
      "Press along the bar's angle, not straight up",
      "Keep hips square — don't twist toward the bar",
      "Brace your core before every press"
    ],
    setupNote: "No landmine attachment? A corner and towel work"
  },
  {
    slug: "smith-machine-seated-overhead-press",
    appId: "smith_seated_ohp",
    name: "Smith Machine Seated Overhead Press",
    group: "Shoulders",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-seated-overhead-press.mp4",
    posterUrl: "/video/exercises/smith-machine-seated-overhead-press-poster.webp",
    tagline: "Seated overhead press on a fixed, steady bar",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set an upright bench under the bar so it sits at shoulder height",
      "Grip just outside shoulders, rotate the bar to unhook it",
      "Press the bar up until arms are nearly straight",
      "Lower to chin level with control and repeat"
    ],
    mistakes: [
      "Sit so the bar passes just in front of your face",
      "Keep your back against the pad",
      "Rotate the bar fully to re-hook when done"
    ],
    setupNote: "Bench position sets the bar path — test with empty bar"
  },
  {
    slug: "upright-row",
    appId: "upright_row",
    name: "Upright Row",
    group: "Shoulders",
    equipment: "Barbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-upright-row.mp4",
    posterUrl: "/video/exercises/barbell-upright-row-poster.webp",
    tagline: "Barbell pull that builds shoulders and traps",
    muscles: [
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Grip a light bar slightly wider than shoulder-width, arms hanging",
      "Pull the bar up your body, elbows leading out wide",
      "Stop when elbows reach shoulder height, then lower slowly"
    ],
    mistakes: [
      "Stop at chest height if your shoulders pinch",
      "Keep the bar close to your body",
      "Lift with your elbows, not your wrists",
      "Use less weight instead of swinging"
    ],
    setupNote: "Hard on touchy shoulders — go wide, light, stop if it pinches"
  },
  {
    slug: "z-press",
    appId: "z_press",
    name: "Z Press",
    group: "Shoulders",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/z-press.mp4",
    posterUrl: "/video/exercises/z-press-poster.webp",
    tagline: "Seated-on-floor press that demands strict posture",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on the floor, legs straight ahead, light dumbbells at shoulders",
      "Sit tall, brace your core, and press both dumbbells overhead",
      "Lower slowly to your shoulders without slumping"
    ],
    mistakes: [
      "Sit tall — don't lean back as you press",
      "Go lighter than your normal seated press",
      "Keep legs flat and heels on the floor"
    ],
    setupNote: "Tight hamstrings? Sit on a low plate or mat"
  },
  {
    slug: "band-curl",
    appId: "band_curl",
    name: "Band Curl",
    group: "Arms",
    equipment: "Resistance Band",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/band-curl.mp4",
    posterUrl: "/video/exercises/band-curl-poster.webp",
    tagline: "Builds your biceps anywhere with just a band",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Stand on the middle of the band, feet hip-width, handles in each hand.",
      "Curl your hands to your shoulders, elbows tucked to your sides.",
      "Lower slowly against the band's pull until your arms are straight."
    ],
    mistakes: [
      "Keep elbows pinned to your sides",
      "Lower slowly instead of letting the band snap back",
      "Stand tall without leaning back to help"
    ],
    setupNote: "Stand wider on the band for more resistance"
  },
  {
    slug: "barbell-curl",
    appId: "barbell_curl",
    name: "Barbell Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-curl.mp4",
    posterUrl: "/video/exercises/barbell-curl-poster.webp",
    tagline: "The classic barbell move for bigger biceps",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Load a light bar and grip it shoulder-width, palms facing up.",
      "Curl the bar to your chest, elbows staying at your sides.",
      "Lower under control until your arms are fully straight."
    ],
    mistakes: [
      "Keep your elbows still, not drifting forward",
      "Go lighter if you need to swing the bar up",
      "Lower slowly instead of dropping the bar"
    ],
    setupNote: "An empty bar is a real starting weight"
  },
  {
    slug: "barbell-drag-curl",
    appId: "barbell_drag_curl",
    name: "Barbell Drag Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-drag-curl.mp4",
    posterUrl: "/video/exercises/barbell-drag-curl-poster.webp",
    tagline: "Drags the bar up your body to isolate biceps",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light barbell at your thighs, shoulder-width grip, palms up.",
      "Drag the bar straight up your body, driving your elbows back.",
      "Stop at your lower ribs, then lower along the same path."
    ],
    mistakes: [
      "Keep the bar touching your body the whole way",
      "Send elbows back, not out to the sides",
      "Expect a shorter range than a normal curl"
    ],
    setupNote: "Go lighter than your regular curl weight"
  },
  {
    slug: "bayesian-curl",
    appId: "bayesian_curl",
    name: "Bayesian Curl",
    group: "Arms",
    equipment: "Cable",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/bayesian-curl.mp4",
    posterUrl: "/video/exercises/bayesian-curl-poster.webp",
    tagline: "Faces away from the cable for a deep biceps stretch",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a pulley low, grab a single handle, and face away.",
      "Step forward until your arm stretches slightly behind you.",
      "Curl the handle to your shoulder, upper arm staying still.",
      "Lower slowly until your arm is straight behind you again."
    ],
    mistakes: [
      "Keep your upper arm back, not drifting forward",
      "Split your stance so the cable can't pull you off balance",
      "Lower all the way to feel the full stretch"
    ],
    setupNote: "Single handle on the lowest pulley setting, facing away"
  },
  {
    slug: "bench-dip",
    appId: "bench_dip",
    name: "Bench Dip",
    group: "Arms",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bench-dips.mp4",
    posterUrl: "/video/exercises/bench-dips-poster.webp",
    tagline: "Uses a bench to build triceps with bodyweight",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a bench edge, hands beside your hips, fingers forward.",
      "Slide your hips off and walk your feet out a little.",
      "Bend your elbows to lower your hips toward the floor.",
      "Press back up until your arms are straight."
    ],
    mistakes: [
      "Keep your hips close to the bench",
      "Point elbows back, not out wide",
      "Keep shoulders down, away from your ears"
    ],
    setupNote: "Start with bent knees, feet flat; straighten legs to progress"
  },
  {
    slug: "cable-curl",
    appId: "cable_curl",
    name: "Cable Curl",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-bar-curl.mp4",
    posterUrl: "/video/exercises/cable-bar-curl-poster.webp",
    tagline: "Smooth, steady tension for learning the curl",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley low, attach a straight bar, pick a light weight.",
      "Step back once and grip the bar palms-up at shoulder width.",
      "Curl the bar to your chest, elbows at your sides.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Stand tall without leaning back to lift",
      "Keep elbows pinned to your sides",
      "Let the stack down slowly, never drop it"
    ],
    setupNote: "Low pulley, straight bar; one step back keeps tension even"
  },
  {
    slug: "cable-hammer-curl",
    appId: "cable_hammer_curl",
    name: "Cable Hammer Curl",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-rope-hammer-curl.mp4",
    posterUrl: "/video/exercises/cable-rope-hammer-curl-poster.webp",
    tagline: "Rope curl that hits biceps and forearms together",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Attach a rope to a low pulley and grip it palms facing in.",
      "Curl the rope to your shoulders, thumbs staying on top.",
      "Lower slowly until your arms hang straight."
    ],
    mistakes: [
      "Keep palms facing each other the whole rep",
      "Keep elbows at your sides",
      "Curl with your arms, not a body swing"
    ],
    setupNote: "Rope attachment on the lowest pulley notch"
  },
  {
    slug: "cable-overhead-tricep-extension",
    appId: "cable_overhead_tricep",
    name: "Cable Overhead Tricep Extension",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-rope-overhead-tricep-extension.mp4",
    posterUrl: "/video/exercises/cable-rope-overhead-tricep-extension-poster.webp",
    tagline: "Works your triceps through a big overhead stretch",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set a rope on a low pulley, face away, bring it overhead.",
      "Stagger your feet and lean forward slightly, elbows beside your ears.",
      "Press the rope forward until your arms are straight.",
      "Bend your elbows slowly to lower your hands behind your head."
    ],
    mistakes: [
      "Keep elbows narrow and pointed forward",
      "Move only your forearms; upper arms stay still",
      "Brace your abs so your lower back doesn't arch"
    ],
    setupNote: "Rope low, staggered stance so the cable can't tip you"
  },
  {
    slug: "close-grip-bench-press",
    appId: "close_grip_bench",
    name: "Close-Grip Bench Press",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-close-grip-bench-press.mp4",
    posterUrl: "/video/exercises/barbell-close-grip-bench-press-poster.webp",
    tagline: "A bench press shifted to load your triceps",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on the bench and grip the bar just inside shoulder width.",
      "Unrack and lower the bar to your lower chest, elbows tucked.",
      "Press up until your arms are straight over your shoulders."
    ],
    mistakes: [
      "Grip just inside shoulder width; narrower strains wrists",
      "Keep elbows tucked, brushing your sides",
      "Touch your lower chest, not your neck"
    ],
    setupNote: "Use a spotter or safety arms before going heavy"
  },
  {
    slug: "close-grip-push-up",
    appId: "close_grip_push_up",
    name: "Close-Grip Push-Up",
    group: "Arms",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/diamond-push-ups.mp4",
    posterUrl: "/video/exercises/diamond-push-ups-poster.webp",
    tagline: "A push-up with narrow hands to target triceps",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Start in a push-up position, hands directly under your shoulders.",
      "Lower your chest with your elbows brushing your sides.",
      "Press back up until your arms are straight."
    ],
    mistakes: [
      "Keep your body in one straight line",
      "Track elbows back, not flared out",
      "Drop to your knees before your form breaks"
    ],
    setupNote: "Knees-down is the smart starting version"
  },
  {
    slug: "concentration-curl",
    appId: "concentration_curl",
    name: "Concentration Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-concentration-curl.mp4",
    posterUrl: "/video/exercises/dumbbell-concentration-curl-poster.webp",
    tagline: "Seated one-arm curl for a focused biceps squeeze",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a bench, light dumbbell in one hand, feet wide.",
      "Rest that elbow against your inner thigh, arm hanging down.",
      "Curl the weight to your shoulder and squeeze.",
      "Lower slowly until your arm is straight."
    ],
    mistakes: [
      "Keep your elbow glued to your thigh",
      "Lower all the way down each rep",
      "Stay still without rocking your torso"
    ],
    setupNote: "Go lighter than you think; this one isolates hard"
  },
  {
    slug: "cross-body-hammer-curl",
    appId: "cross_body_hammer_curl",
    name: "Cross-Body Hammer Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cross-body-hammer-curl.mp4",
    posterUrl: "/video/exercises/cross-body-hammer-curl-poster.webp",
    tagline: "Curls across your body for thicker arms",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding dumbbells at your sides, palms facing your legs.",
      "Curl one dumbbell across your body toward the opposite shoulder.",
      "Lower slowly, then repeat with the other arm."
    ],
    mistakes: [
      "Keep your palm facing in the whole rep",
      "Aim for the opposite shoulder, not straight up",
      "Keep your torso square without twisting"
    ],
    setupNote: "Alternate arms so each side gets full attention"
  },
  {
    slug: "diamond-push-up",
    appId: "diamond_push_up",
    name: "Diamond Push-Up",
    group: "Arms",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/diamond-push-ups.mp4",
    posterUrl: "/video/exercises/diamond-push-ups-poster.webp",
    tagline: "The toughest push-up for triceps, hands in a diamond",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Start in a push-up position, thumbs and index fingers forming a diamond.",
      "Lower your chest toward your hands, elbows staying tight.",
      "Press up until your arms are straight."
    ],
    mistakes: [
      "Place hands under your chest, not your face",
      "Keep hips level with your shoulders",
      "Start from your knees if full reps stall"
    ],
    setupNote: "Harder than regular push-ups; knees down is fine"
  },
  {
    slug: "dumbbell-curl",
    appId: "dumbbell_curl",
    name: "Dumbbell Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-curl.mp4",
    posterUrl: "/video/exercises/dumbbell-curl-poster.webp",
    tagline: "The simplest way to start building your biceps",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding light dumbbells at your sides, palms facing forward.",
      "Curl both weights to your shoulders, elbows staying put.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Keep elbows at your sides, not drifting forward",
      "Lower with control; the way down builds muscle too",
      "Pick a weight you can move without swinging"
    ],
    setupNote: "Start light; five to ten pounds is a real start"
  },
  {
    slug: "ez-bar-curl",
    appId: "ez_bar_curl",
    name: "EZ-Bar Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/close-grip-barbell-curl.mp4",
    posterUrl: "/video/exercises/close-grip-barbell-curl-poster.webp",
    tagline: "Builds your biceps with a wrist-friendly bar",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Grab an EZ bar with light weight, hands on the angled grips.",
      "Stand tall with elbows tucked at your sides.",
      "Curl the bar to shoulder height and squeeze your biceps.",
      "Lower slowly until your arms are straight."
    ],
    mistakes: [
      "Keep elbows pinned at your sides",
      "Lower with control, don't drop the bar",
      "Stand still — no swinging from your hips"
    ],
    setupNote: "Angled grips take pressure off your wrists — use them."
  },
  {
    slug: "farmers-carry",
    appId: "farmers_carry",
    name: "Farmer's Carry",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-farmers-carry.mp4",
    posterUrl: "/video/exercises/kettlebell-farmers-carry-poster.webp",
    tagline: "Grip and core strength from carrying heavy weight",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Pick two dumbbells you can hold for about 30 seconds.",
      "Stand tall with shoulders back, arms hanging at your sides.",
      "Walk with slow, steady steps for 30-40 seconds."
    ],
    mistakes: [
      "Stand tall — don't lean to one side",
      "Take short, controlled steps",
      "Keep shoulders back, not shrugged toward your ears"
    ],
    setupNote: "Heavy enough to challenge your grip, light enough to stand tall."
  },
  {
    slug: "hammer-curl",
    appId: "hammer_curl",
    name: "Hammer Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-hammer-curl.mp4",
    posterUrl: "/video/exercises/dumbbell-hammer-curl-poster.webp",
    tagline: "Curls with palms facing in for thicker arms",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells at your sides, palms facing your body.",
      "Curl both dumbbells to shoulder height, palms staying inward.",
      "Lower slowly back to your sides."
    ],
    mistakes: [
      "Keep palms facing each other the whole way",
      "Curl without swinging your torso",
      "Lower slowly — that half counts too"
    ],
    setupNote: "Palms face each other from start to finish."
  },
  {
    slug: "incline-dumbbell-curl",
    appId: "incline_dumbbell_curl",
    name: "Incline Dumbbell Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-incline-curl.mp4",
    posterUrl: "/video/exercises/dumbbell-incline-curl-poster.webp",
    tagline: "A deep stretch curl for your biceps",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a bench to 45 degrees and sit back with light dumbbells.",
      "Let your arms hang straight down, palms facing forward.",
      "Curl both dumbbells up without moving your upper arms.",
      "Lower slowly until your arms hang fully straight."
    ],
    mistakes: [
      "Keep your head and back against the bench",
      "Let arms hang fully down between reps",
      "Go lighter than your standing curl weight"
    ],
    setupNote: "Bench at 45 degrees — the lean back creates the stretch."
  },
  {
    slug: "incline-hammer-curl",
    appId: "db_incline_hammer_curl",
    name: "Incline Hammer Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-incline-hammer-curl.mp4",
    posterUrl: "/video/exercises/dumbbell-incline-hammer-curl-poster.webp",
    tagline: "Stretch-position curls for biceps and forearms",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a bench to 45 degrees and sit back with light dumbbells.",
      "Let arms hang straight down, palms facing each other.",
      "Curl up without letting your elbows drift forward.",
      "Lower slowly to a full hang."
    ],
    mistakes: [
      "Keep shoulders against the bench",
      "Palms stay facing in the whole rep",
      "Lower all the way before the next curl"
    ],
    setupNote: "Go lighter than your standing hammer curl."
  },
  {
    slug: "jm-press",
    appId: "jm_press",
    name: "JM Press",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/jm-press.mp4",
    posterUrl: "/video/exercises/jm-press-poster.webp",
    tagline: "Half press, half extension — a heavy triceps builder",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a bench with an empty or light bar, shoulder-width grip.",
      "Lower the bar toward your chin, elbows high and pushed forward.",
      "Pause when your forearms touch your biceps.",
      "Press the bar back up by straightening your elbows."
    ],
    mistakes: [
      "Learn close-grip bench press first",
      "Keep the bar path over your chin, not your chest",
      "Add weight slowly over weeks, not sets"
    ],
    setupNote: "Advanced — start with an empty bar and ask for a spotter."
  },
  {
    slug: "lying-dumbbell-tricep-extension",
    appId: "lying_db_tricep_extension",
    name: "Lying Dumbbell Tricep Extension",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-decline-skullcrusher.mp4",
    posterUrl: "/video/exercises/dumbbell-decline-skullcrusher-poster.webp",
    tagline: "Works the back of your arms from a bench",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a bench holding light dumbbells straight above your chest.",
      "Bend elbows to lower the weights beside your ears.",
      "Press back to straight, keeping upper arms still."
    ],
    mistakes: [
      "Keep elbows pointing at the ceiling",
      "Lower beside your head, not toward your face",
      "Move only your forearms — upper arms stay frozen"
    ],
    setupNote: "Lighter than you think — control matters most here."
  },
  {
    slug: "machine-preacher-curl",
    appId: "machine_preacher_curl",
    name: "Machine Preacher Curl",
    group: "Arms",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-preacher-curl.mp4",
    posterUrl: "/video/exercises/machine-preacher-curl-poster.webp",
    tagline: "Supported biceps curls — the machine keeps you honest",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a light weight and set the seat so armpits rest on the pad.",
      "Curl the handles up until your biceps squeeze.",
      "Lower slowly until arms are almost straight."
    ],
    mistakes: [
      "Keep your chest against the pad",
      "Lower gently — don't let the stack slam",
      "Stop just short of locking your elbows"
    ],
    setupNote: "Armpits snug on the pad — that angle protects your elbows."
  },
  {
    slug: "machine-tricep-extension",
    appId: "machine_tricep_extension",
    name: "Machine Tricep Extension",
    group: "Arms",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-tricep-extension.mp4",
    posterUrl: "/video/exercises/machine-tricep-extension-poster.webp",
    tagline: "Machine-guided extensions for the back of your arms",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a light weight and set the seat so elbows align with the pivot.",
      "Grip the handles with elbows resting on the pad.",
      "Press down until your arms are fully straight.",
      "Return slowly without letting the stack touch down."
    ],
    mistakes: [
      "Keep elbows on the pad the whole set",
      "Straighten fully — half reps skip the best part",
      "Control the return, don't let it snap back"
    ],
    setupNote: "Line your elbows up with the machine's pivot point."
  },
  {
    slug: "overhead-tricep-extension",
    appId: "overhead_tricep_extension",
    name: "Overhead Tricep Extension",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-seated-overhead-tricep-extension.mp4",
    posterUrl: "/video/exercises/dumbbell-seated-overhead-tricep-extension-poster.webp",
    tagline: "One dumbbell overhead to work the whole triceps",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Stand tall and press one light dumbbell overhead with both hands.",
      "Lower the weight behind your head by bending your elbows.",
      "Press back to straight, keeping elbows close to your ears."
    ],
    mistakes: [
      "Keep elbows pointing forward, close to your ears",
      "Lower only as far as your shoulders allow comfortably",
      "Brace your abs so your lower back doesn't arch"
    ],
    setupNote: "Cup the top end of the dumbbell with both palms."
  },
  {
    slug: "plate-pinch-hold",
    appId: "plate_pinch",
    name: "Plate Pinch Hold",
    group: "Arms",
    equipment: "Other",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/plate-pinch.mp4",
    posterUrl: "/video/exercises/plate-pinch-poster.webp",
    tagline: "Pinch a plate to build serious grip strength",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Grip a smooth plate by its edge, thumb on one side.",
      "Stand tall and let the plate hang at your side.",
      "Hold for 20-30 seconds, then switch hands."
    ],
    mistakes: [
      "Pinch with your fingertips, not a full wrap",
      "Stand over a mat in case it slips",
      "Keep your shoulder relaxed, not shrugged"
    ],
    setupNote: "Start with a light 10-pound plate — pinching is harder than it looks."
  },
  {
    slug: "preacher-curl",
    appId: "preacher_curl",
    name: "Preacher Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/ez-bar-preacher-curl.mp4",
    posterUrl: "/video/exercises/ez-bar-preacher-curl-poster.webp",
    tagline: "Bench-supported curls that isolate your biceps",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so armpits rest on the pad, bar loaded light.",
      "Grip the bar underhand at shoulder width.",
      "Curl until your forearms point straight up.",
      "Lower slowly, stopping just before your arms straighten."
    ],
    mistakes: [
      "Keep upper arms flat on the pad",
      "Pause at the bottom instead of bouncing up",
      "Lower with control — that half builds muscle too"
    ],
    setupNote: "Armpits on top of the pad — no gap."
  },
  {
    slug: "reverse-curl",
    appId: "reverse_curl",
    name: "Reverse Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/reverse-grip-barbell-curl.mp4",
    posterUrl: "/video/exercises/reverse-grip-barbell-curl-poster.webp",
    tagline: "Palms-down curls that build forearms and grip",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light bar at your thighs, palms facing down.",
      "Curl to shoulder height, keeping wrists straight.",
      "Lower slowly back to your thighs."
    ],
    mistakes: [
      "Keep wrists flat and straight, not bent back",
      "Use much less weight than a regular curl",
      "Pin elbows to your sides"
    ],
    setupNote: "Go noticeably lighter than your normal curl weight."
  },
  {
    slug: "reverse-wrist-curl",
    appId: "reverse_wrist_curl",
    name: "Reverse Wrist Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-wrist-extension.mp4",
    posterUrl: "/video/exercises/dumbbell-wrist-extension-poster.webp",
    tagline: "Tiny lifts for the top of your forearms",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      }
    ],
    steps: [
      "Sit with a light bar, forearms resting on thighs, palms down.",
      "Let your hands hang just past your knees.",
      "Lift your knuckles toward the ceiling as far as comfortable.",
      "Lower slowly and repeat."
    ],
    mistakes: [
      "Move only your wrists — forearms stay planted",
      "Use a very light bar — this muscle is small",
      "Lift and lower slowly, no bouncing"
    ],
    setupNote: "The empty bar alone may be plenty of weight."
  },
  {
    slug: "reverse-grip-pushdown",
    appId: "reverse_grip_pushdown",
    name: "Reverse-Grip Pushdown",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/reverse-grip-tricep-pushdown.mp4",
    posterUrl: "/video/exercises/reverse-grip-tricep-pushdown-poster.webp",
    tagline: "Works your triceps with palms facing up",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley high, attach a straight bar, pick a light weight.",
      "Grip the bar underhand, palms up, elbows tucked at your sides.",
      "Push the bar down until your arms straighten, then pause.",
      "Let it rise slowly back to elbow height and repeat."
    ],
    mistakes: [
      "Keep your elbows pinned to your sides",
      "Stand tall instead of leaning over the bar",
      "Let the bar rise slowly instead of snapping up",
      "Go lighter if your wrists ache"
    ],
    setupNote: "High pulley, straight bar, lighter weight than a normal pushdown."
  },
  {
    slug: "rope-tricep-pushdown",
    appId: "rope_pushdown",
    name: "Rope Tricep Pushdown",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-rope-pushdown.mp4",
    posterUrl: "/video/exercises/cable-rope-pushdown-poster.webp",
    tagline: "Builds the back of your arms on the cable machine",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley high, clip on the rope, choose a light weight.",
      "Hold the rope ends with elbows tucked tight to your sides.",
      "Push down and slightly apart until your arms are straight.",
      "Return slowly to the start without letting the stack slam."
    ],
    mistakes: [
      "Keep your elbows glued to your sides",
      "Stand upright instead of hunching over the cable",
      "Control the way up, not just the way down"
    ],
    setupNote: "Elbows stay pinned — only your forearms should move."
  },
  {
    slug: "single-arm-overhead-cable-extension",
    appId: "single_arm_overhead_cable_ext",
    name: "Single-Arm Overhead Cable Extension",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/single-arm-overhead-cable-extension.mp4",
    posterUrl: "/video/exercises/single-arm-overhead-cable-extension-poster.webp",
    tagline: "Stretches each triceps one arm at a time",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley low, pick a light weight, hold the handle.",
      "Face away, press the handle overhead, elbow pointing at the ceiling.",
      "Lower the handle behind your head until you feel a stretch.",
      "Extend back up until your arm is straight, then repeat."
    ],
    mistakes: [
      "Keep your elbow still — only the forearm moves",
      "Brace your abs so your back doesn't arch",
      "Stagger your feet for steadier balance"
    ],
    setupNote: "Low pulley and light weight — the stretch feels heavier than expected."
  },
  {
    slug: "skull-crusher",
    appId: "skull_crusher",
    name: "Skull Crusher",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-skullcrusher.mp4",
    posterUrl: "/video/exercises/dumbbell-skullcrusher-poster.webp",
    tagline: "Lying barbell move that targets just your triceps",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a flat bench holding a light barbell over your chest.",
      "Bend only your elbows, lowering the bar toward your forehead.",
      "Stop just above your forehead, then press back up.",
      "Keep your upper arms vertical and still the whole set."
    ],
    mistakes: [
      "Keep upper arms still — don't let elbows drift back",
      "Lower slowly; the bar should never touch your head",
      "Start lighter than you think — control matters most here"
    ],
    setupNote: "An EZ-curl bar is easier on the wrists than straight."
  },
  {
    slug: "spider-curl",
    appId: "spider_curl",
    name: "Spider Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/spider-curl.mp4",
    posterUrl: "/video/exercises/spider-curl-poster.webp",
    tagline: "Chest-down curl that keeps your biceps working the whole time",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a bench to about 45 degrees, grab light dumbbells, lie chest-down.",
      "Let the dumbbells hang straight down, palms facing forward.",
      "Curl both weights up without moving your upper arms.",
      "Lower slowly until your arms are fully straight."
    ],
    mistakes: [
      "Let your arms hang straight — no swinging forward",
      "Keep your chest glued to the bench",
      "Lower all the way down on every rep"
    ],
    setupNote: "Bench at roughly 45 degrees, chest supported, arms hanging free."
  },
  {
    slug: "tate-press",
    appId: "tate_press",
    name: "Tate Press",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/tate-press.mp4",
    posterUrl: "/video/exercises/tate-press-poster.webp",
    tagline: "Dumbbell press variation that targets your triceps",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on a flat bench, light dumbbells pressed over your chest, palms forward.",
      "Bend your elbows outward so the dumbbells sink toward your chest.",
      "Touch the inner ends lightly to your chest.",
      "Press back up by straightening your elbows."
    ],
    mistakes: [
      "Go light — this angle is new for most people",
      "Move slowly and smoothly, never bouncing off your chest",
      "Keep your wrists firm so the dumbbells don't tilt"
    ],
    setupNote: "Use much less weight than your usual press — leverage is unforgiving."
  },
  {
    slug: "tricep-dip",
    appId: "tricep_dip",
    name: "Tricep Dip",
    group: "Arms",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/parralel-bar-dips.mp4",
    posterUrl: "/video/exercises/parralel-bar-dips-poster.webp",
    tagline: "Uses your bodyweight to build triceps anywhere",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a bench edge, hands beside your hips, fingers forward.",
      "Slide your hips off, legs out, arms holding you up.",
      "Lower until your elbows bend to about ninety degrees.",
      "Press back up until your arms are straight."
    ],
    mistakes: [
      "Keep your hips close to the bench as you lower",
      "Point your elbows straight back, not out to the sides",
      "Bend your knees anytime to make it easier",
      "Stop shallow if your shoulders complain"
    ],
    setupNote: "Feet closer means easier; legs straight means harder."
  },
  {
    slug: "tricep-kickback",
    appId: "tricep_kickback",
    name: "Tricep Kickback",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-tricep-kickback.mp4",
    posterUrl: "/video/exercises/dumbbell-tricep-kickback-poster.webp",
    tagline: "A light dumbbell squeeze for the back of your arm",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "rear-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light dumbbell, hinge forward, free hand braced on a bench.",
      "Raise your elbow so your upper arm lines up with your back.",
      "Straighten your arm behind you and squeeze for a second.",
      "Bend the elbow to return, keeping the upper arm still."
    ],
    mistakes: [
      "Keep your upper arm frozen in place",
      "Squeeze at the top instead of swinging the weight",
      "Go lighter — this move needs almost no weight"
    ],
    setupNote: "Pick a small dumbbell — light weight works this muscle plenty."
  },
  {
    slug: "tricep-pushdown",
    appId: "tricep_pushdown",
    name: "Tricep Pushdown",
    group: "Arms",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-bar-pushdown.mp4",
    posterUrl: "/video/exercises/cable-bar-pushdown-poster.webp",
    tagline: "The classic cable move for the back of your arms",
    muscles: [
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley high, attach a bar, pick a comfortable light weight.",
      "Grip the bar overhand, elbows tucked tight to your sides.",
      "Push down until your arms are straight, pause briefly.",
      "Let the bar rise slowly to chest height and repeat."
    ],
    mistakes: [
      "Keep your elbows at your sides the whole set",
      "Stand tall instead of leaning your bodyweight onto the bar",
      "Control the bar on the way up too"
    ],
    setupNote: "Elbows pinned to your ribs — that's the whole exercise."
  },
  {
    slug: "wrist-curl",
    appId: "wrist_curl",
    name: "Wrist Curl",
    group: "Arms",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-wrist-curl.mp4",
    posterUrl: "/video/exercises/barbell-wrist-curl-poster.webp",
    tagline: "Simple barbell move that strengthens your forearms",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a bench holding a light barbell, forearms resting on thighs.",
      "Let your wrists hang just past your knees, palms up.",
      "Curl your wrists up as high as they'll go.",
      "Lower slowly until your wrists bend fully back."
    ],
    mistakes: [
      "Move only your wrists — forearms stay on your thighs",
      "Use a light bar; forearms like higher reps",
      "Lower slowly instead of letting the bar drop"
    ],
    setupNote: "Forearms fully supported on your thighs, wrists hanging past your knees."
  },
  {
    slug: "wrist-roller",
    appId: "wrist_roller",
    name: "Wrist Roller",
    group: "Arms",
    equipment: "Other",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/wrist-roller.mp4",
    posterUrl: "/video/exercises/wrist-roller-poster.webp",
    tagline: "Rolls a hanging weight up to build forearm strength",
    muscles: [
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Clip a light plate to the roller's rope and stand tall.",
      "Hold the handle at chest height with arms extended.",
      "Twist hand over hand to wind the weight all the way up.",
      "Reverse the motion to slowly lower it back down."
    ],
    mistakes: [
      "Start with the lightest plate — this burns fast",
      "Unroll with control; don't let the rope spin free",
      "Bend your elbows slightly if your shoulders tire first"
    ],
    setupNote: "Lightest plate first — the burn arrives sooner than you expect."
  },
  {
    slug: "zottman-curl",
    appId: "zottman_curl",
    name: "Zottman Curl",
    group: "Arms",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/zottman-curl.mp4",
    posterUrl: "/video/exercises/zottman-curl-poster.webp",
    tagline: "Curl up, flip your grip, lower — biceps plus forearms",
    muscles: [
      {
        muscle: "biceps",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Stand holding light dumbbells at your sides, palms facing forward.",
      "Curl both weights up like a normal curl.",
      "Rotate your palms to face down at the top.",
      "Lower slowly palms-down, then flip back at the bottom."
    ],
    mistakes: [
      "Lower extra slowly — that's where the forearm work happens",
      "Go lighter than your normal curls",
      "Keep your elbows at your sides, no swinging"
    ],
    setupNote: "Pick a weight you can lower slowly with palms down."
  },
  {
    slug: "b-stance-hip-thrust",
    appId: "b_stance_hip_thrust",
    name: "B-Stance Hip Thrust",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/b-stance-hip-thrust.mp4",
    posterUrl: "/video/exercises/b-stance-hip-thrust-poster.webp",
    tagline: "One leg does most of the work for your glutes",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Sit against a bench with a light bar padded across your hips.",
      "Plant one foot flat; rest the other heel slightly ahead.",
      "Drive through the flat foot until your hips reach full height.",
      "Lower slowly, then finish all reps before switching sides."
    ],
    mistakes: [
      "Keep your chin tucked and ribs down at the top.",
      "Push through your whole foot, not your toes.",
      "Let the front heel help only a little."
    ],
    setupNote: "Bench edge should hit just below your shoulder blades."
  },
  {
    slug: "back-extension",
    appId: "back_extension",
    name: "Back Extension",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/back-extension.mp4",
    posterUrl: "/video/exercises/back-extension-poster.webp",
    tagline: "Strengthens your lower back, glutes, and hamstrings",
    muscles: [
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pad so it sits just below your hip bones.",
      "Hook your heels under the rollers and cross arms over chest.",
      "Lower your torso slowly until you feel a light stretch.",
      "Lift back up until your body forms a straight line."
    ],
    mistakes: [
      "Rise to a straight line, not beyond it.",
      "Move slow and smooth — no swinging.",
      "Keep your neck relaxed and eyes down."
    ],
    setupNote: "Pad below your hip bones so your hips hinge freely."
  },
  {
    slug: "barbell-back-squat",
    appId: "barbell_squat",
    name: "Barbell Back Squat",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-squat.mp4",
    posterUrl: "/video/exercises/barbell-squat-poster.webp",
    tagline: "The classic full lower-body strength builder",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the rack to shoulder height and start with a light weight.",
      "Step under, rest bar on your upper back, stand, step back.",
      "Sit down slowly until your thighs reach about parallel.",
      "Drive up through your whole foot to stand tall."
    ],
    mistakes: [
      "Keep your heels down the whole time.",
      "Push your knees out over your toes.",
      "Keep your chest up as you sit down.",
      "Brace your abs before every rep."
    ],
    setupNote: "Rack the bar at shoulder height so unracking feels easy."
  },
  {
    slug: "barbell-glute-bridge",
    appId: "glute_bridge",
    name: "Barbell Glute Bridge",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/band-glute-bridge.mp4",
    posterUrl: "/video/exercises/band-glute-bridge-poster.webp",
    tagline: "Floor-based glute builder — simpler than the hip thrust",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on the floor with a padded, light bar over your hips.",
      "Plant both feet flat, knees bent, heels close to you.",
      "Drive hips up until your body forms a straight line.",
      "Squeeze at the top, then lower with control."
    ],
    mistakes: [
      "Push through your heels, not your toes.",
      "Stop when hips are level — no arching your back.",
      "Keep your chin tucked toward your chest."
    ],
    setupNote: "Use a bar pad — the weight rests right on your hips."
  },
  {
    slug: "barbell-split-squat",
    appId: "barbell_split_squat",
    name: "Barbell Split Squat",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-split-squat.mp4",
    posterUrl: "/video/exercises/barbell-split-squat-poster.webp",
    tagline: "Trains each leg on its own for balanced strength",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Rest a light bar on your upper back, feet hip-width.",
      "Step one foot back about two feet, back heel up.",
      "Lower straight down until the back knee nearly touches.",
      "Push through the front foot to stand; switch legs after your set."
    ],
    mistakes: [
      "Drop straight down, not forward.",
      "Keep the front knee tracking over your toes.",
      "Take a longer stance if your front heel lifts."
    ],
    setupNote: "Balance is the hard part — start with just the bar."
  },
  {
    slug: "bodyweight-squat",
    appId: "bodyweight_squat",
    name: "Bodyweight Squat",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bodyweight-squat.mp4",
    posterUrl: "/video/exercises/bodyweight-squat-poster.webp",
    tagline: "The first squat everyone should learn",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Stand with feet shoulder-width, toes turned slightly out.",
      "Reach arms forward and sit back like reaching for a chair.",
      "Lower until your thighs are near parallel, heels staying down.",
      "Push through your whole foot to stand tall."
    ],
    mistakes: [
      "Keep your heels on the floor.",
      "Let your knees follow your toes.",
      "Keep your chest up as you lower."
    ],
    setupNote: "No equipment needed — just clear floor space."
  },
  {
    slug: "box-jump",
    appId: "box_jump",
    name: "Box Jump",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/box-jump.mp4",
    posterUrl: "/video/exercises/box-jump-poster.webp",
    tagline: "Builds leg power with a safe, simple jump",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Stand one short step from a low, sturdy box.",
      "Swing arms back, bend knees, and jump onto the box.",
      "Land softly with both feet flat and knees bent.",
      "Step down — never jump down — and reset."
    ],
    mistakes: [
      "Step down every rep to protect your knees.",
      "Land quietly with bent knees.",
      "Land in a quarter squat, not a deep crouch."
    ],
    setupNote: "Choose a low box — knee height is plenty to start."
  },
  {
    slug: "box-squat",
    appId: "box_squat",
    name: "Box Squat",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bodyweight-box-squat.mp4",
    posterUrl: "/video/exercises/bodyweight-box-squat-poster.webp",
    tagline: "Squat to a box for consistent depth every rep",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Place a knee-height box behind you; start with a light bar.",
      "Unrack the bar and step back until the box touches your calves.",
      "Sit back slowly until you touch the box lightly.",
      "Pause a moment, then drive up to standing."
    ],
    mistakes: [
      "Touch down gently — never drop onto the box.",
      "Keep your shins mostly vertical as you sit back.",
      "Stay tight on the box; don't fully relax."
    ],
    setupNote: "Box height sets your depth — knee height works for most."
  },
  {
    slug: "bulgarian-split-squat",
    appId: "bulgarian_split_squat",
    name: "Bulgarian Split Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bulgarian-split-squat.mp4",
    posterUrl: "/video/exercises/bulgarian-split-squat-poster.webp",
    tagline: "Single-leg squat with your back foot raised",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells and stand two feet in front of a bench.",
      "Rest the top of your back foot on the bench.",
      "Lower straight down until the back knee hovers near the floor.",
      "Drive up through the front foot; switch legs after your set."
    ],
    mistakes: [
      "Keep most of your weight on the front leg.",
      "Hop the front foot forward if you feel cramped.",
      "Lower straight down instead of lunging forward."
    ],
    setupNote: "Find your distance first — no weights on the first set."
  },
  {
    slug: "cable-glute-kickback",
    appId: "cable_kickback",
    name: "Cable Glute Kickback",
    group: "Legs",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-kickback.mp4",
    posterUrl: "/video/exercises/cable-kickback-poster.webp",
    tagline: "Isolates your glutes one leg at a time",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley low, pick a light weight, strap the cuff to one ankle.",
      "Hold the frame and lean slightly forward.",
      "Kick that leg straight back and squeeze your glute.",
      "Return slowly; finish all reps before switching legs."
    ],
    mistakes: [
      "Squeeze the glute — don't arch your lower back.",
      "Keep the kick smooth and controlled, not a swing.",
      "Keep your hips square to the machine."
    ],
    setupNote: "Go lighter than you think — this move rewards control."
  },
  {
    slug: "cable-pull-through",
    appId: "cable_pull_through",
    name: "Cable Pull-Through",
    group: "Legs",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-pull-through.mp4",
    posterUrl: "/video/exercises/cable-pull-through-poster.webp",
    tagline: "Teaches the hip hinge and builds your glutes",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley low with a rope and a light weight.",
      "Face away, grab the rope between your legs, step forward.",
      "Push your hips back until you feel your hamstrings stretch.",
      "Stand tall by squeezing your glutes forward."
    ],
    mistakes: [
      "Keep your back flat as you push hips back.",
      "Keep knees softly bent — this isn't a squat.",
      "Stand tall by squeezing glutes, not leaning back."
    ],
    setupNote: "Step forward until the plates lift off the stack."
  },
  {
    slug: "calf-press",
    appId: "calf_press",
    name: "Calf Press",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/horizontal-leg-press-calf-press.mp4",
    posterUrl: "/video/exercises/horizontal-leg-press-calf-press-poster.webp",
    tagline: "Trains your calves using the leg press machine",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Sit in the leg press and choose a light weight.",
      "Place the balls of your feet on the platform's lower edge.",
      "Push through your toes until your ankles fully extend.",
      "Lower slowly until you feel a calf stretch."
    ],
    mistakes: [
      "Move only your ankles — keep legs still.",
      "Lower all the way to feel the stretch.",
      "Go slow — no bouncing at the bottom."
    ],
    setupNote: "Set the seat so your legs are almost straight."
  },
  {
    slug: "calf-raise",
    appId: "calf_raise",
    name: "Calf Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/standing-calf-raise-machine.mp4",
    posterUrl: "/video/exercises/standing-calf-raise-machine-poster.webp",
    tagline: "The classic standing calf builder",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the shoulder pads to your height and choose a light weight.",
      "Stand with the balls of your feet on the platform edge.",
      "Rise as high as you can onto your toes.",
      "Lower slowly until your heels dip below the edge."
    ],
    mistakes: [
      "Pause at the top and bottom; no bouncing.",
      "Keep your knees straight but not locked hard.",
      "Use the full range — all the way up and down."
    ],
    setupNote: "Set pads low enough to stand under without squatting."
  },
  {
    slug: "clamshell",
    appId: "clamshell",
    name: "Clamshell",
    group: "Legs",
    equipment: "Resistance Band",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/band-hip-abduction.mp4",
    posterUrl: "/video/exercises/band-hip-abduction-poster.webp",
    tagline: "Wakes up the small glute muscles on your side",
    muscles: [
      {
        muscle: "abductors",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Loop a light band just above your knees and lie on your side.",
      "Stack your hips, bend knees to about ninety degrees.",
      "Lift the top knee like a clam opening, feet together.",
      "Lower slowly and keep tension in the band."
    ],
    mistakes: [
      "Keep your hips stacked — don't roll backward.",
      "Move just the knee; keep your feet touching.",
      "Go slow — the burn means it's working."
    ],
    setupNote: "A light band is plenty — these muscles are small."
  },
  {
    slug: "donkey-calf-raise",
    appId: "donkey_calf_raise",
    name: "Donkey Calf Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bodyweight-donkey-calf-raise.mp4",
    posterUrl: "/video/exercises/bodyweight-donkey-calf-raise-poster.webp",
    tagline: "Stretches and strengthens your calves through a big range",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a light weight, place hips under the pad, forearms on the rest.",
      "Stand on the platform edge with the balls of your feet.",
      "Lower your heels slowly until you feel a calf stretch.",
      "Press up onto your toes as high as you can."
    ],
    mistakes: [
      "Pause at the bottom to feel the calf stretch.",
      "Rise all the way onto your toes.",
      "Keep a slight, steady bend in your knees."
    ],
    setupNote: "Balls of your feet on the edge so heels drop fully."
  },
  {
    slug: "dumbbell-front-squat",
    appId: "db_front_squat",
    name: "Dumbbell Front Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-front-squat.mp4",
    posterUrl: "/video/exercises/dumbbell-front-squat-poster.webp",
    tagline: "A squat with dumbbells at your shoulders, extra quad focus",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells on your shoulders, feet about shoulder-width apart.",
      "Brace your abs and keep your chest tall.",
      "Squat down until your thighs are about parallel to the floor.",
      "Push through your whole foot to stand back up."
    ],
    mistakes: [
      "Keep elbows up so the dumbbells stay put.",
      "Keep your heels down the whole time.",
      "Sit down slowly instead of dropping."
    ],
    setupNote: "Rest dumbbells on your shoulders, not held out front."
  },
  {
    slug: "dumbbell-lateral-lunge",
    appId: "db_lateral_lunge",
    name: "Dumbbell Lateral Lunge",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-lateral-lunge.mp4",
    posterUrl: "/video/exercises/dumbbell-lateral-lunge-poster.webp",
    tagline: "A sideways lunge for inner thighs and glutes",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "adductors",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Hold one light dumbbell at your chest with room to step sideways.",
      "Step wide to one side and sit back into that hip.",
      "Keep the other leg straight and your chest up.",
      "Push off the bent leg to stand, then switch sides."
    ],
    mistakes: [
      "Keep the bent knee tracking over your toes.",
      "Push your hips back and keep your chest up.",
      "Keep both feet pointing mostly forward."
    ],
    setupNote: "One dumbbell at your chest keeps balancing simple."
  },
  {
    slug: "dumbbell-sumo-squat",
    appId: "db_sumo_squat",
    name: "Dumbbell Sumo Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-sumo-squat.mp4",
    posterUrl: "/video/exercises/dumbbell-sumo-squat-poster.webp",
    tagline: "A wide squat that reaches your inner thighs",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "adductors",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Take a wide stance, toes out, a light dumbbell hanging between your legs.",
      "Squat straight down, keeping your chest tall.",
      "Go as low as comfortable, knees tracking over your toes.",
      "Drive through your heels to stand tall."
    ],
    mistakes: [
      "Push your knees out in line with your toes.",
      "Keep your chest tall the whole rep.",
      "Keep your heels planted."
    ],
    setupNote: "Stance well wider than shoulders, toes turned out."
  },
  {
    slug: "forward-lunge",
    appId: "forward_lunge",
    name: "Forward Lunge",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/forward-lunge.mp4",
    posterUrl: "/video/exercises/forward-lunge-poster.webp",
    tagline: "A classic stepping lunge, no equipment needed",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Stand tall with clear space in front of you.",
      "Step forward and lower until both knees bend to about 90 degrees.",
      "Keep your chest up and front heel planted.",
      "Push off the front foot to step back together."
    ],
    mistakes: [
      "Step far enough that your front knee stays over your ankle.",
      "Lower your back knee straight down, not forward.",
      "Keep your steps hip-width apart for balance."
    ],
    setupNote: "No weight needed; master balance before adding dumbbells."
  },
  {
    slug: "frog-pump",
    appId: "frog_pump",
    name: "Frog Pump",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/frog-pump.mp4",
    posterUrl: "/video/exercises/frog-pump-poster.webp",
    tagline: "A floor glute pump with feet pressed together",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abductors",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, soles of feet together, knees dropped out wide.",
      "Pull your heels close to your hips, arms flat beside you.",
      "Squeeze your glutes and lift your hips toward the ceiling.",
      "Pause at the top, then lower with control."
    ],
    mistakes: [
      "Lift with your glutes, not your lower back.",
      "Squeeze hard at the top of every rep.",
      "Keep your ribs down and chin tucked."
    ],
    setupNote: "Heels pulled close to your hips work the glutes hardest."
  },
  {
    slug: "front-squat",
    appId: "front_squat",
    name: "Front Squat",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/front-squat.mp4",
    posterUrl: "/video/exercises/front-squat-poster.webp",
    tagline: "A barbell squat held on your front shoulders",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the rack to shoulder height and start with an empty bar.",
      "Rest the bar on your front shoulders, elbows lifted high.",
      "Squat down, staying as upright as you can.",
      "Drive up through your whole foot, elbows still high."
    ],
    mistakes: [
      "Keep elbows high so the bar cannot roll forward.",
      "Relax your grip; fingertips under the bar are fine.",
      "Keep your heels down as you drive up."
    ],
    setupNote: "Learn the rack position with an empty bar first."
  },
  {
    slug: "front-foot-elevated-split-squat",
    appId: "ffe_split_squat",
    name: "Front-Foot-Elevated Split Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/front-foot-elevated-split-squat.mp4",
    posterUrl: "/video/exercises/front-foot-elevated-split-squat-poster.webp",
    tagline: "A split squat with extra depth for the front leg",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Rest your front foot on a low plate, light dumbbells at your sides.",
      "Step your back foot behind you into a split stance.",
      "Lower until your back knee nearly touches the floor.",
      "Push through the front foot to stand; switch legs after your set."
    ],
    mistakes: [
      "Keep most of your weight on the front leg.",
      "Lower slowly; the extra depth is the point.",
      "Keep your torso tall, not tipped forward."
    ],
    setupNote: "A one-inch plate under the front foot is plenty."
  },
  {
    slug: "glute-bridge",
    appId: "bodyweight_glute_bridge",
    name: "Glute Bridge",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/glute-bridge.mp4",
    posterUrl: "/video/exercises/glute-bridge-poster.webp",
    tagline: "A simple floor lift that wakes up your glutes",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, knees bent, feet flat near your hips.",
      "Squeeze your glutes and lift your hips until your body is straight.",
      "Hold the top for a second, then lower slowly."
    ],
    mistakes: [
      "Stop once your body makes a straight line.",
      "Push through your heels, not your toes.",
      "Squeeze your glutes before your hips leave the floor."
    ],
    setupNote: "Feet close enough that your fingertips can graze your heels."
  },
  {
    slug: "glute-ham-raise",
    appId: "glute_ham_raise",
    name: "Glute-Ham Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/nordic-hamstring-curl.mp4",
    posterUrl: "/video/exercises/nordic-hamstring-curl-poster.webp",
    tagline: "A hard hamstring curl using your own body weight",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pad so your knees rest just behind it, feet locked in.",
      "Start upright, body in a straight line from knees to head.",
      "Lower forward slowly, resisting with your hamstrings.",
      "Curl back up; push off the plate if you stall."
    ],
    mistakes: [
      "Bend only at the knees; keep hips straight.",
      "Lower slowly instead of dropping forward.",
      "Push off the foot plate whenever you stall."
    ],
    setupNote: "Genuinely hard; start assisted, pushing off the foot plate."
  },
  {
    slug: "goblet-squat",
    appId: "goblet_squat",
    name: "Goblet Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-goblet-squat.mp4",
    posterUrl: "/video/exercises/dumbbell-goblet-squat-poster.webp",
    tagline: "The friendliest way to learn the squat",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Hold one light dumbbell vertically at your chest, feet shoulder-width apart.",
      "Sit down slowly, keeping the dumbbell close to your chest.",
      "Go until your elbows brush the inside of your knees.",
      "Push through your whole foot to stand up."
    ],
    mistakes: [
      "Keep the dumbbell touching your chest.",
      "Push your knees out gently in line with your toes.",
      "Keep your heels down as you stand."
    ],
    setupNote: "Hold the top end of the dumbbell like a goblet."
  },
  {
    slug: "good-morning",
    appId: "good_morning",
    name: "Good Morning",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/good-mornings.mp4",
    posterUrl: "/video/exercises/good-mornings-poster.webp",
    tagline: "A hip hinge that builds hamstrings and lower back",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Rest an empty bar across your upper back, feet hip-width apart.",
      "Soften your knees and push your hips straight back.",
      "Hinge forward until your hamstrings stretch, back flat.",
      "Squeeze your glutes to stand back up tall."
    ],
    mistakes: [
      "Keep your back flat, never rounded.",
      "Push your hips back instead of just leaning over.",
      "Stay light; this move rewards stretch, not load."
    ],
    setupNote: "Start with an empty bar; add weight much later."
  },
  {
    slug: "hack-squat",
    appId: "hack_squat",
    name: "Hack Squat",
    group: "Legs",
    equipment: "Machine",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/machine-hack-squat.mp4",
    posterUrl: "/video/exercises/machine-hack-squat-poster.webp",
    tagline: "A machine squat that loads your quads safely",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Choose a light weight and set your back flat against the pad.",
      "Place feet shoulder-width on the platform, then release the handles.",
      "Lower slowly until your knees bend to about 90 degrees.",
      "Press through your whole foot without locking your knees."
    ],
    mistakes: [
      "Keep your lower back pressed into the pad.",
      "Lower under control instead of dropping.",
      "Set feet higher on the platform if your knees complain."
    ],
    setupNote: "Find the safety catches and release handles before loading up."
  },
  {
    slug: "hip-abduction",
    appId: "hip_abduction",
    name: "Hip Abduction",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-hip-abduction.mp4",
    posterUrl: "/video/exercises/machine-hip-abduction-poster.webp",
    tagline: "Presses your knees apart to work outer glutes",
    muscles: [
      {
        muscle: "abductors",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a light weight and sit with knees inside the pads.",
      "Sit tall and hold the handles.",
      "Press your knees apart as far as comfortable.",
      "Pause, then let the pads come back slowly."
    ],
    mistakes: [
      "Let the pads return slowly every rep.",
      "Keep your hips on the seat.",
      "Lean slightly forward to feel your glutes more."
    ],
    setupNote: "Choose a weight you can pause at the widest point."
  },
  {
    slug: "hip-thrust",
    appId: "hip_thrust",
    name: "Hip Thrust",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-hip-thrust.mp4",
    posterUrl: "/video/exercises/barbell-hip-thrust-poster.webp",
    tagline: "Builds strong glutes with your back braced on a bench",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Sit with upper back on a bench, light padded bar over your hips.",
      "Plant feet flat, shins vertical, chin gently tucked.",
      "Drive through heels until hips are level with your knees.",
      "Squeeze glutes, then lower with control."
    ],
    mistakes: [
      "Push through heels, not your toes.",
      "Stop when hips are level — don't arch your back.",
      "Look forward, not up at the ceiling."
    ],
    setupNote: "Roll a pad onto the bar — bare metal digs in."
  },
  {
    slug: "horizontal-leg-press",
    appId: "machine_horizontal_leg_press",
    name: "Horizontal Leg Press",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-horizontal-leg-press.mp4",
    posterUrl: "/video/exercises/machine-horizontal-leg-press-poster.webp",
    tagline: "Works quads and glutes with full back support",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Choose a light weight and sit with feet hip-width on the plate.",
      "Press the plate away until legs are almost straight.",
      "Bend knees slowly toward your chest, then press back out."
    ],
    mistakes: [
      "Keep a slight knee bend at the top.",
      "Lower slowly — don't let the stack slam.",
      "Keep hips pressed into the seat."
    ],
    setupNote: "Slide the seat so knees start near 90 degrees."
  },
  {
    slug: "jump-squat",
    appId: "jump_squat",
    name: "Jump Squat",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/jump-squats.mp4",
    posterUrl: "/video/exercises/jump-squats-poster.webp",
    tagline: "Builds leg power with an explosive bodyweight jump",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Stand with feet shoulder-width in a clear, grippy space.",
      "Squat halfway down, swinging your arms back.",
      "Jump straight up, driving arms overhead.",
      "Land softly on bent knees and sink into the next rep."
    ],
    mistakes: [
      "Land quietly — soft knees absorb the impact.",
      "Keep knees tracking over your toes.",
      "Start with small hops; height comes later."
    ],
    setupNote: "Do these early in the workout, while legs are fresh."
  },
  {
    slug: "kettlebell-romanian-deadlift",
    appId: "kettlebell_rdl",
    name: "Kettlebell Romanian Deadlift",
    group: "Legs",
    equipment: "Kettlebell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-romanian-deadlift.mp4",
    posterUrl: "/video/exercises/kettlebell-romanian-deadlift-poster.webp",
    tagline: "Teaches the hip hinge while strengthening your hamstrings",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Stand tall, light kettlebell hanging in front of your thighs.",
      "Push hips back, sliding the bell down your legs.",
      "Stop when your hamstrings feel a stretch, back flat.",
      "Squeeze glutes to stand tall again."
    ],
    mistakes: [
      "Keep your back flat, chest proud.",
      "Keep the bell brushing your legs.",
      "Push hips back instead of bending knees."
    ],
    setupNote: "Go light — the stretch matters more than the load."
  },
  {
    slug: "leg-curl",
    appId: "leg_curl",
    name: "Leg Curl",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/seated-leg-curl.mp4",
    posterUrl: "/video/exercises/seated-leg-curl-poster.webp",
    tagline: "Isolates your hamstrings from a supported seat",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Sit down, ankle pad just above your heels, light weight",
      "Curl your heels down and back as far as comfortable",
      "Return slowly until legs are nearly straight"
    ],
    mistakes: [
      "Keep hips glued to the seat",
      "Move slowly in both directions — no kicking",
      "Choose full range over heavy weight"
    ],
    setupNote: "Line your knees up with the machine's pivot"
  },
  {
    slug: "leg-extension",
    appId: "leg_extension",
    name: "Leg Extension",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-leg-extension.mp4",
    posterUrl: "/video/exercises/machine-leg-extension-poster.webp",
    tagline: "Isolates your quads by straightening your legs against weight",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Sit back, shin pad just above your ankles, light weight",
      "Straighten your legs until knees are fully extended",
      "Pause a moment, then lower slowly"
    ],
    mistakes: [
      "Lower with control instead of dropping the stack",
      "Keep your back against the seat",
      "Squeeze briefly at the top of each rep"
    ],
    setupNote: "Knees should line up with the machine's pivot"
  },
  {
    slug: "leg-press",
    appId: "leg_press",
    name: "Leg Press",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-leg-press.mp4",
    posterUrl: "/video/exercises/machine-leg-press-poster.webp",
    tagline: "Builds total leg strength on a guided sled",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Start light, sit in, feet shoulder-width and centered on the platform",
      "Release the safety handles, then lower until knees reach about 90 degrees",
      "Press back up, stopping just short of locked knees"
    ],
    mistakes: [
      "Keep your heels flat on the platform",
      "Keep your lower back on the seat",
      "Go only as deep as hips stay down"
    ],
    setupNote: "Know how the safety handles work before loading plates"
  },
  {
    slug: "lying-leg-curl",
    appId: "lying_leg_curl",
    name: "Lying Leg Curl",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/lying-leg-curl.mp4",
    posterUrl: "/video/exercises/lying-leg-curl-poster.webp",
    tagline: "Curls your hamstrings while lying face down",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      }
    ],
    steps: [
      "Lie face down, pad just above your heels, light weight",
      "Curl your heels toward your glutes",
      "Lower slowly until legs are almost straight"
    ],
    mistakes: [
      "Keep hips pressed into the bench",
      "Curl smoothly — no jerking the weight",
      "Take two slow seconds on the way down"
    ],
    setupNote: "Kneecaps just off the bench, knees at the pivot"
  },
  {
    slug: "machine-glute-kickback",
    appId: "machine_glute_kickback",
    name: "Machine Glute Kickback",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/glute-kickback-machine.mp4",
    posterUrl: "/video/exercises/glute-kickback-machine-poster.webp",
    tagline: "Trains one glute at a time with a backward push",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Set light weight, one foot on the platform, hands on handles",
      "Press the platform back until your hip fully opens",
      "Squeeze, then return with control",
      "Finish the set, then switch legs"
    ],
    mistakes: [
      "Move from the hip, not the lower back",
      "Squeeze at the top instead of bouncing",
      "Do the same reps on both sides"
    ],
    setupNote: "Keep chest on the pad so only your leg moves"
  },
  {
    slug: "machine-hip-adduction",
    appId: "machine_hip_adduction",
    name: "Machine Hip Adduction",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-hip-adduction.mp4",
    posterUrl: "/video/exercises/machine-hip-adduction-poster.webp",
    tagline: "Strengthens your inner thighs with a seated squeeze",
    muscles: [
      {
        muscle: "adductors",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Set light weight, sit tall with the pads inside your knees",
      "Squeeze your legs together slowly until the pads meet",
      "Open back out with control"
    ],
    mistakes: [
      "Pick a start width that stretches, never pinches",
      "Squeeze slowly — no slamming together",
      "Keep your back against the seat"
    ],
    setupNote: "Start with a gentle width; you can widen next set"
  },
  {
    slug: "machine-hip-thrust",
    appId: "machine_hip_thrust",
    name: "Machine Hip Thrust",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-hip-thrust.mp4",
    posterUrl: "/video/exercises/machine-hip-thrust-poster.webp",
    tagline: "Hip thrust strength without setting up a barbell",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Set light weight, sit against the pad, belt over hips, feet flat",
      "Drive through heels until hips are fully extended",
      "Squeeze glutes at the top, lower with control"
    ],
    mistakes: [
      "Push through heels, not toes",
      "Tuck chin; don't arch your lower back",
      "Pause for a real squeeze at the top"
    ],
    setupNote: "Set feet so shins are vertical at the top"
  },
  {
    slug: "nordic-curl",
    appId: "nordic_curl",
    name: "Nordic Curl",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/nordic-hamstring-curl.mp4",
    posterUrl: "/video/exercises/nordic-hamstring-curl-poster.webp",
    tagline: "Lowers your body forward on hamstring strength alone",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Kneel on padding with ankles anchored under something solid",
      "Lower forward as slowly as possible, hips staying straight",
      "Catch yourself with your hands at the bottom",
      "Push off lightly and pull back up"
    ],
    mistakes: [
      "Fight the way down — slow is the exercise",
      "Keep hips straight, in line with shoulders",
      "Use your hands to help — that's expected, not cheating"
    ],
    setupNote: "Genuinely hard — expect soreness; start with three slow lowers"
  },
  {
    slug: "pendulum-squat",
    appId: "pendulum_squat",
    name: "Pendulum Squat",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/pendulum-squat-v-squat.mp4",
    posterUrl: "/video/exercises/pendulum-squat-v-squat-poster.webp",
    tagline: "Deep, guided squats with your back fully supported",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Set light weight, shoulders under pads, feet high on the platform",
      "Release the safety and squat as deep as heels allow",
      "Drive through your whole foot back to the top"
    ],
    mistakes: [
      "Keep heels down for the entire rep",
      "Control the way down — the arc adds stretch",
      "Stop short of locking your knees"
    ],
    setupNote: "Find the safety release before adding any plates"
  },
  {
    slug: "reverse-hack-squat",
    appId: "reverse_hack_squat",
    name: "Reverse Hack Squat",
    group: "Legs",
    equipment: "Machine",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/reverse-hack-squat.mp4",
    posterUrl: "/video/exercises/reverse-hack-squat-poster.webp",
    tagline: "A hack squat facing in, shifting work toward glutes",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Face the machine, chest on pad, shoulders under supports, light weight",
      "Release the safeties and push hips back as knees bend",
      "Squat until thighs are near parallel",
      "Drive back up through your whole foot"
    ],
    mistakes: [
      "Keep your chest glued to the pad",
      "Push hips back, not straight down",
      "Add weight only once the path feels natural"
    ],
    setupNote: "Practice the safety catches with an empty sled first"
  },
  {
    slug: "reverse-lunge",
    appId: "reverse_lunge",
    name: "Reverse Lunge",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bodyweight-reverse-lunge.mp4",
    posterUrl: "/video/exercises/bodyweight-reverse-lunge-poster.webp",
    tagline: "A knee-friendly lunge that steps backward instead of forward",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Stand tall with clear space behind you, feet hip-width apart",
      "Step one foot back and lower until both knees reach 90 degrees",
      "Push through your front heel to stand back up",
      "Alternate legs each rep"
    ],
    mistakes: [
      "Keep your front knee above your ankle",
      "Take a longer step back if you feel wobbly",
      "Keep your chest up and torso tall"
    ],
    setupNote: "No equipment needed — just clear space behind you"
  },
  {
    slug: "romanian-deadlift",
    appId: "romanian_deadlift",
    name: "Romanian Deadlift",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-romanian-deadlift.mp4",
    posterUrl: "/video/exercises/barbell-romanian-deadlift-poster.webp",
    tagline: "The hip hinge that builds hamstrings and glutes",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light barbell at your thighs, feet hip-width, knees slightly bent",
      "Push your hips back, sliding the bar down your legs",
      "Stop when you feel a stretch in your hamstrings, around mid-shin",
      "Drive your hips forward to stand tall"
    ],
    mistakes: [
      "Keep the bar brushing your legs the whole way",
      "Keep your back flat from head to hips",
      "Bend at the hips, not the knees"
    ],
    setupNote: "Start light — an empty bar is plenty to learn the hinge"
  },
  {
    slug: "seated-calf-raise",
    appId: "seated_calf_raise",
    name: "Seated Calf Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/seated-calf-raise.mp4",
    posterUrl: "/video/exercises/seated-calf-raise-poster.webp",
    tagline: "Builds the deep lower part of your calves",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set light weight, thigh pad snug, balls of feet on the platform",
      "Release the safety catch and let your heels sink low",
      "Press up onto your toes as high as you can",
      "Lower slowly, feeling the stretch each rep"
    ],
    mistakes: [
      "Let your heels drop fully between reps",
      "Press all the way to your tiptoes",
      "Move slowly — bouncing wastes the rep"
    ],
    setupNote: "Pad snug on your thighs, not your knees"
  },
  {
    slug: "single-leg-calf-raise",
    appId: "single_leg_calf_raise",
    name: "Single-Leg Calf Raise",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/single-leg-standing-calf-raise.mp4",
    posterUrl: "/video/exercises/single-leg-standing-calf-raise-poster.webp",
    tagline: "Fixes strength gaps one calf at a time",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a dumbbell in one hand, other hand on a wall",
      "Stand on the same-side leg, free foot hooked behind your ankle",
      "Rise high onto your toes, pause, then lower slowly"
    ],
    mistakes: [
      "Use the wall for balance, not to push off",
      "Press through your big toe, not the outside edge",
      "Lower slowly for a full stretch"
    ],
    setupNote: "Skip the dumbbell until balance feels easy"
  },
  {
    slug: "single-leg-glute-bridge",
    appId: "single_leg_glute_bridge",
    name: "Single-Leg Glute Bridge",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/single-leg-glute-bridge.mp4",
    posterUrl: "/video/exercises/single-leg-glute-bridge-poster.webp",
    tagline: "One glute at a time, no equipment needed",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, knees bent, feet flat near your hips",
      "Extend one leg straight, keeping both thighs in line",
      "Push through your planted heel and lift your hips",
      "Squeeze at the top, lower slowly, switch legs halfway through"
    ],
    mistakes: [
      "Keep your hips level — no sagging side",
      "Push through your heel, not your toes",
      "Squeeze your glute instead of arching your lower back"
    ],
    setupNote: "A mat under your back makes this comfier"
  },
  {
    slug: "single-leg-hip-thrust",
    appId: "single_leg_hip_thrust",
    name: "Single-Leg Hip Thrust",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/single-leg-hip-thrust.mp4",
    posterUrl: "/video/exercises/single-leg-hip-thrust-poster.webp",
    tagline: "A harder bridge with shoulders raised on a bench",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Sit with your upper back against a bench, feet flat",
      "Lift one foot, keeping that knee bent",
      "Drive your hips up until your body is a straight line",
      "Lower slowly, finish your reps, then switch sides"
    ],
    mistakes: [
      "Tuck your chin and look forward, not up",
      "Keep hips level — no twisting",
      "Lower with control instead of dropping"
    ],
    setupNote: "Own the two-leg hip thrust before trying this"
  },
  {
    slug: "single-leg-romanian-deadlift",
    appId: "single_leg_rdl",
    name: "Single-Leg Romanian Deadlift",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/single-leg-dumbbell-romanian-deadlift.mp4",
    posterUrl: "/video/exercises/single-leg-dumbbell-romanian-deadlift-poster.webp",
    tagline: "Balance and hamstring strength in one move",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Hold a light dumbbell in one hand, stand on the opposite leg",
      "Hinge forward at your hips, back leg drifting straight behind",
      "Lower the dumbbell toward mid-shin, back flat",
      "Push through your heel to stand tall"
    ],
    mistakes: [
      "Keep both hips facing the floor",
      "Shorten the range if you start wobbling",
      "Keep a soft bend in your standing knee"
    ],
    setupNote: "Practice with no weight until you can balance a full set"
  },
  {
    slug: "single-leg-step-down",
    appId: "single_leg_step_down",
    name: "Single-Leg Step-Down",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/single-leg-step-down.mp4",
    posterUrl: "/video/exercises/single-leg-step-down-poster.webp",
    tagline: "Builds knee control one slow step at a time",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Stand on a low step, one foot hanging off the edge",
      "Bend your standing knee and lower the free heel toward the floor",
      "Tap the floor lightly — don't rest your weight there",
      "Press back up through your standing leg"
    ],
    mistakes: [
      "Keep your knee tracking over your middle toes",
      "Lower slowly — the descent is the exercise",
      "Keep your hips level as you lower"
    ],
    setupNote: "Start with a low step — height raises difficulty fast"
  },
  {
    slug: "sissy-squat",
    appId: "sissy_squat",
    name: "Sissy Squat",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/sissy-squat.mp4",
    posterUrl: "/video/exercises/sissy-squat-poster.webp",
    tagline: "A deep quad burn using only your bodyweight",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Stand by something sturdy to hold, feet hip-width apart",
      "Rise onto your toes and lean back slightly, hips straight",
      "Bend your knees forward and lower as far as comfortable",
      "Pull yourself back up with your quads"
    ],
    mistakes: [
      "Keep hips straight — bend only at the knees",
      "Start shallow; depth comes with practice",
      "Hold support until every rep feels controlled"
    ],
    setupNote: "Big knee stretch — skip it if your knees complain"
  },
  {
    slug: "smith-machine-calf-raise",
    appId: "smith_calf_raise",
    name: "Smith Machine Calf Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-calf-raise.mp4",
    posterUrl: "/video/exercises/smith-machine-calf-raise-poster.webp",
    tagline: "Loaded calf raises with the bar held steady",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar at shoulder height with light weight",
      "Step under, bar across upper back, balls of feet on a plate",
      "Twist the bar to unrack, then rise onto your toes",
      "Lower your heels slowly, pause at the stretch, repeat"
    ],
    mistakes: [
      "Rise to full tiptoe every rep",
      "Lower slowly — no bouncing",
      "Keep knees straight but not locked"
    ],
    setupNote: "A plate under your toes deepens the stretch"
  },
  {
    slug: "smith-machine-squat",
    appId: "smith_squat",
    name: "Smith Machine Squat",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/smith-machine-squat.mp4",
    posterUrl: "/video/exercises/smith-machine-squat-poster.webp",
    tagline: "A guided squat — the bar balances for you",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar just below shoulder height and start light",
      "Step under, bar on upper back, feet slightly ahead of you",
      "Twist to unrack, then squat until thighs are near parallel",
      "Drive through your whole foot to stand back up"
    ],
    mistakes: [
      "Keep feet slightly forward, not under the bar",
      "Track your knees over your toes",
      "Go only as deep as stays smooth"
    ],
    setupNote: "Practice the unrack twist with an empty bar"
  },
  {
    slug: "stability-ball-leg-curl",
    appId: "stability_ball_leg_curl",
    name: "Stability Ball Leg Curl",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/stability-ball-leg-curl.mp4",
    posterUrl: "/video/exercises/stability-ball-leg-curl-poster.webp",
    tagline: "Hamstring curls using a ball instead of a machine",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, heels and calves resting on the ball",
      "Lift your hips so your body forms a straight line",
      "Bend your knees, rolling the ball toward your hips",
      "Straighten your legs slowly without letting your hips drop"
    ],
    mistakes: [
      "Keep your hips up the whole set",
      "Roll slowly so the ball tracks straight",
      "Press your arms into the floor for balance"
    ],
    setupNote: "A firm, fully inflated ball rolls most predictably"
  },
  {
    slug: "standing-cable-hip-abduction",
    appId: "standing_cable_hip_abduction",
    name: "Standing Cable Hip Abduction",
    group: "Legs",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/standing-cable-hip-abduction.mp4",
    posterUrl: "/video/exercises/standing-cable-hip-abduction-poster.webp",
    tagline: "Strengthens the outer hip that steadies your stride",
    muscles: [
      {
        muscle: "abductors",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley to its lowest point and pick light weight",
      "Cuff your far ankle, stand sideways, hold the frame",
      "Sweep the cuffed leg out to the side, knee straight",
      "Return slowly — don't let the stack slam"
    ],
    mistakes: [
      "Stay tall instead of leaning away",
      "Lift only as far as your hip allows",
      "Control the return — it counts too"
    ],
    setupNote: "Go lighter than feels necessary — this muscle is small"
  },
  {
    slug: "standing-calf-raise",
    appId: "standing_calf_raise",
    name: "Standing Calf Raise",
    group: "Legs",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/standing-calf-raise-machine.mp4",
    posterUrl: "/video/exercises/standing-calf-raise-machine-poster.webp",
    tagline: "The classic machine move for bigger calves",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set the shoulder pads low and choose a light weight",
      "Step in, balls of feet on the edge, stand tall",
      "Lower your heels for a deep stretch",
      "Press up onto your toes, pause, lower slowly"
    ],
    mistakes: [
      "Use full range before adding weight",
      "Pause at the top instead of bouncing",
      "Stand tall — don't hunch under the pads"
    ],
    setupNote: "Set pads so you must press up to lift the weight"
  },
  {
    slug: "static-split-squat",
    appId: "static_split_squat",
    name: "Static Split Squat",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/split-squat-isometric-hold.mp4",
    posterUrl: "/video/exercises/split-squat-isometric-hold-poster.webp",
    tagline: "Builds each leg on its own without moving your feet",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells at your sides and take one big step forward",
      "Lower straight down until your back knee hovers just above the floor",
      "Push through your front foot to stand, keeping both feet planted",
      "Finish all reps, then switch legs"
    ],
    mistakes: [
      "Drop your back knee straight down, not forward",
      "Keep your torso upright instead of leaning over your front leg",
      "Keep most of your weight on the front foot",
      "Widen your stance slightly if you feel wobbly"
    ],
    setupNote: "Start with light dumbbells — balance is the hard part here"
  },
  {
    slug: "stiff-leg-deadlift",
    appId: "stiff_leg_deadlift",
    name: "Stiff-Leg Deadlift",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-stiff-leg-deadlifts.mp4",
    posterUrl: "/video/exercises/barbell-stiff-leg-deadlifts-poster.webp",
    tagline: "Stretches and strengthens your hamstrings from the hips",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Load a light barbell and stand with feet hip-width, knees slightly bent",
      "Push your hips back and lower the bar down along your legs",
      "Stop when your hamstrings feel a strong stretch, back still flat",
      "Drive your hips forward to stand tall"
    ],
    mistakes: [
      "Lower only as far as your back stays flat",
      "Push your hips back instead of bending at the waist",
      "Keep the bar brushing your legs the whole way",
      "Keep a slight knee bend — stiff legs, not locked"
    ],
    setupNote: "Go lighter than a normal deadlift — the stretch does the work"
  },
  {
    slug: "sumo-deadlift",
    appId: "sumo_deadlift",
    name: "Sumo Deadlift",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-sumo-deadlift.mp4",
    posterUrl: "/video/exercises/kettlebell-sumo-deadlift-poster.webp",
    tagline: "A wide-stance deadlift that is easier on your lower back",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "adductors",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Stand at the bar with a wide stance, toes turned slightly out",
      "Grip the bar inside your knees, arms straight, chest up",
      "Push the floor apart and stand up, hips and chest rising together",
      "Lower the bar back down with control"
    ],
    mistakes: [
      "Push your knees out over your toes, not inward",
      "Lift your chest before you pull",
      "Keep the bar close — light contact with your shins is fine"
    ],
    setupNote: "Start with just the bar to find your stance width"
  },
  {
    slug: "tibialis-raise",
    appId: "tibialis_raise",
    name: "Tibialis Raise",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/tibialis-raise.mp4",
    posterUrl: "/video/exercises/tibialis-raise-poster.webp",
    tagline: "Strengthens your shins to protect knees and ankles",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Lean your back against a wall with feet about a foot out",
      "Lift your toes toward your shins as high as they go",
      "Lower slowly until your toes almost touch the floor, then repeat"
    ],
    mistakes: [
      "Move slowly — no bouncing at the bottom",
      "Keep your heels planted on the floor",
      "Lift your toes as high as you can each rep"
    ],
    setupNote: "Moving your feet further from the wall makes it harder"
  },
  {
    slug: "walking-lunge",
    appId: "walking_lunge",
    name: "Walking Lunge",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/lunge-walking.mp4",
    posterUrl: "/video/exercises/lunge-walking-poster.webp",
    tagline: "Lunges that travel — legs, glutes, and balance in one",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells at your sides in a clear stretch of floor",
      "Step forward and lower until your back knee nearly touches down",
      "Push off your front foot and step straight into the next lunge",
      "Keep alternating legs, chest tall the whole way"
    ],
    mistakes: [
      "Take slightly wider steps if you feel wobbly",
      "Push through your whole front foot, not just the toes",
      "Keep your torso tall instead of leaning over your knee"
    ],
    setupNote: "Pick a path with 10-15 clear steps ahead of you"
  },
  {
    slug: "wall-sit",
    appId: "wall_sit",
    name: "Wall Sit",
    group: "Legs",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: true,
    videoUrl: "/video/exercises/wall-sit.mp4",
    posterUrl: "/video/exercises/wall-sit-poster.webp",
    tagline: "A no-movement quad burner you can do anywhere",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Lean your back flat against a wall, feet about two feet out",
      "Slide down until your thighs are level with the floor",
      "Hold for 20-30 seconds, breathing normally the whole time"
    ],
    mistakes: [
      "Keep your knees above your ankles, not past your toes",
      "Press your whole back into the wall",
      "Rest hands at your sides, not on your thighs"
    ],
    setupNote: "Sliding down less far makes it easier — start there"
  },
  {
    slug: "weighted-step-up",
    appId: "weighted_step_up",
    name: "Weighted Step-Up",
    group: "Legs",
    equipment: "Dumbbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-step-up-low.mp4",
    posterUrl: "/video/exercises/dumbbell-step-up-low-poster.webp",
    tagline: "One-leg power from stepping onto a box with weight",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Hold light dumbbells at your sides, facing a stable knee-height box",
      "Place your whole foot on the box and stand up through it",
      "Lower yourself back down slowly with that same leg",
      "Finish all reps on one leg before switching"
    ],
    mistakes: [
      "Drive through your top leg, not off your bottom foot",
      "Lower with control instead of dropping off the box",
      "Keep your chest up as you step"
    ],
    setupNote: "Master bodyweight step-ups on a stable box before adding dumbbells"
  },
  {
    slug: "zercher-squat",
    appId: "zercher_squat",
    name: "Zercher Squat",
    group: "Legs",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/zercher-squat.mp4",
    posterUrl: "/video/exercises/zercher-squat-poster.webp",
    tagline: "A squat with the bar cradled in your elbows",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bar at elbow height in a rack with light weight",
      "Cradle the bar in your elbow crooks, hands clasped, and step back",
      "Squat down between your knees, keeping chest and elbows up",
      "Drive through your whole foot to stand tall"
    ],
    mistakes: [
      "Pad the bar with a towel if it digs in",
      "Keep your elbows high so the bar stays put",
      "Stay upright — this squat punishes leaning forward"
    ],
    setupNote: "Start much lighter than a back squat — arm comfort limits the load"
  },
  {
    slug: "bicycle-crunch",
    appId: "bicycle_crunch",
    name: "Bicycle Crunch",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/decline-crunch.mp4",
    posterUrl: "/video/exercises/decline-crunch-poster.webp",
    tagline: "Twisting crunch that works abs and obliques together",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, hands behind head, knees lifted to 90 degrees.",
      "Bring one knee in while twisting your opposite elbow toward it.",
      "Extend the other leg out straight, hovering above the floor.",
      "Switch sides slowly, one rep each side, staying controlled."
    ],
    mistakes: [
      "Twist from your ribs, not by pulling your neck.",
      "Keep your lower back pressed into the floor.",
      "Slow down; fast reps do less."
    ],
    setupNote: "A mat under your lower back makes this much more comfortable."
  },
  {
    slug: "bird-dog",
    appId: "bird_dog",
    name: "Bird Dog",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/bird-dog.mp4",
    posterUrl: "/video/exercises/bird-dog-poster.webp",
    tagline: "Gentle balance move for a steadier core and back",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Start on hands and knees, wrists under shoulders, knees under hips.",
      "Extend one arm forward and the opposite leg straight back.",
      "Hold for a second, hips level, then return slowly.",
      "Switch to the opposite arm and leg each rep."
    ],
    mistakes: [
      "Keep hips level; don't let them tilt sideways.",
      "Reach long and low, not high.",
      "Move slowly; this is balance, not speed."
    ],
    setupNote: "A mat under your knees keeps the position comfortable."
  },
  {
    slug: "cable-crunch",
    appId: "cable_crunch",
    name: "Cable Crunch",
    group: "Core",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/kneeling-cable-crunch.mp4",
    posterUrl: "/video/exercises/kneeling-cable-crunch-poster.webp",
    tagline: "Kneeling crunch with weight your abs can grow with",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Set a rope at the top of a cable stack; pick moderate weight.",
      "Kneel facing the machine, holding the rope beside your head.",
      "Crunch your ribs down toward your hips, rounding your upper back.",
      "Rise back up slowly until your abs feel a stretch."
    ],
    mistakes: [
      "Curl your spine; don't just bow at the hips.",
      "Keep hands fixed beside your head; arms don't pull.",
      "Lighten the weight if your hips rock back."
    ],
    setupNote: "Kneel far enough back that the cable stays taut."
  },
  {
    slug: "cable-side-bend",
    appId: "cable_side_bend",
    name: "Cable Side Bend",
    group: "Core",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-side-bend.mp4",
    posterUrl: "/video/exercises/cable-side-bend-poster.webp",
    tagline: "Standing side bend that targets your obliques",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set a handle at hip height and pick a light weight.",
      "Stand side-on; hold the handle with your nearest hand.",
      "Bend sideways away from the machine, squeezing your waist.",
      "Return upright with control; switch sides after the set."
    ],
    mistakes: [
      "Bend straight sideways, not forward or back.",
      "Keep hips still; move only your torso.",
      "Go light; your waist doesn't need much weight."
    ],
    setupNote: "Stand far enough away to keep tension the whole rep."
  },
  {
    slug: "captains-chair-knee-raise",
    appId: "captains_chair_knee_raise",
    name: "Captain's Chair Knee Raise",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/captains-chair-knee-raise.mp4",
    posterUrl: "/video/exercises/captains-chair-knee-raise-poster.webp",
    tagline: "Knee raise on forearm pads, easier than hanging",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Set your forearms on the pads, back against the rest, legs hanging.",
      "Lift your knees toward your chest, curling your hips up slightly.",
      "Lower your legs slowly until they hang straight down."
    ],
    mistakes: [
      "Curl your hips up, not just your knees.",
      "Lower slowly instead of letting your legs swing.",
      "Keep shoulders down, away from your ears."
    ],
    setupNote: "Press your lower back into the pad before each rep."
  },
  {
    slug: "dead-bug",
    appId: "dead_bug",
    name: "Dead Bug",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dead-bug.mp4",
    posterUrl: "/video/exercises/dead-bug-poster.webp",
    tagline: "Slow floor drill that teaches real core control",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your back, arms straight up, knees bent above hips.",
      "Lower one arm and the opposite leg toward the floor.",
      "Stop before your lower back lifts, then return and switch sides."
    ],
    mistakes: [
      "Keep your lower back glued to the floor.",
      "Breathe out slowly as your limbs lower.",
      "Shorten the range if your back starts arching."
    ],
    setupNote: "Use a mat and keep the pace slow."
  },
  {
    slug: "decline-sit-up",
    appId: "decline_sit_up",
    name: "Decline Sit-Up",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/decline-sit-up.mp4",
    posterUrl: "/video/exercises/decline-sit-up-poster.webp",
    tagline: "Sit-up on a slope for extra range",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Set the bench to a slight decline and hook your feet under the pads.",
      "Cross your arms over your chest and lower yourself back slowly.",
      "Curl up, ribs toward hips, until you're sitting tall.",
      "Lower back down with control and repeat."
    ],
    mistakes: [
      "Curl up smoothly instead of jerking.",
      "Cross arms on your chest, not behind your neck.",
      "Come down slower than you go up."
    ],
    setupNote: "Start at the lowest decline angle; steeper can come later."
  },
  {
    slug: "dumbbell-side-bend",
    appId: "db_side_bend",
    name: "Dumbbell Side Bend",
    group: "Core",
    equipment: "Dumbbell",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/dumbbell-side-bend.mp4",
    posterUrl: "/video/exercises/dumbbell-side-bend-poster.webp",
    tagline: "Simple waist move with a single dumbbell",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Hold one moderate dumbbell at your side, feet hip-width apart.",
      "Bend sideways toward the dumbbell, sliding it down your thigh.",
      "Pull yourself back upright using your opposite side.",
      "Finish the set, then swap the dumbbell to the other hand."
    ],
    mistakes: [
      "Bend straight sideways, not forward.",
      "Keep hips still; move only your torso.",
      "Lower slowly; don't drop into the stretch."
    ],
    setupNote: "Use one dumbbell only; two cancel each other out."
  },
  {
    slug: "hanging-leg-raise",
    appId: "hanging_leg_raise",
    name: "Hanging Leg Raise",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/hanging-knee-raises.mp4",
    posterUrl: "/video/exercises/hanging-knee-raises-poster.webp",
    tagline: "Hang from a bar and lift your legs",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "lats",
        role: "secondary"
      }
    ],
    steps: [
      "Hang from a pull-up bar, overhand grip, shoulder-width apart.",
      "Lift your legs to hip height, knees bent if needed.",
      "Lower slowly until straight, pausing so no swing builds."
    ],
    mistakes: [
      "Start with bent knees; straight legs come later.",
      "Pause at the bottom to kill any swing.",
      "Curl your hips up instead of just lifting legs."
    ],
    setupNote: "Pick a bar high enough that your feet clear the floor."
  },
  {
    slug: "high-to-low-cable-chop",
    appId: "high_cable_chop",
    name: "High-to-Low Cable Chop",
    group: "Core",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-wood-chopper.mp4",
    posterUrl: "/video/exercises/cable-wood-chopper-poster.webp",
    tagline: "Diagonal pull that trains your core to rotate",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a handle at the top of the stack; stand side-on, light weight.",
      "Grab it with both hands, arms nearly straight.",
      "Pull diagonally down across your body, turning your torso.",
      "Return slowly along the same path; switch sides after the set."
    ],
    mistakes: [
      "Turn your torso; don't just swing your arms.",
      "Keep arms nearly straight; they're handles, not the engine.",
      "Pivot your back foot so your hips can turn."
    ],
    setupNote: "Stand a full step away so the cable stays taut."
  },
  {
    slug: "kettlebell-windmill",
    appId: "kettlebell_windmill",
    name: "Kettlebell Windmill",
    group: "Core",
    equipment: "Kettlebell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-windmill.mp4",
    posterUrl: "/video/exercises/kettlebell-windmill-poster.webp",
    tagline: "Advanced hip hinge with a kettlebell held overhead",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "side-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Press a light kettlebell overhead; feet wide, toes angled away from it.",
      "Push your hip toward the kettlebell side, eyes on the bell.",
      "Slide your free hand down your leg as far as comfortable.",
      "Stand tall again, keeping the overhead arm locked straight throughout."
    ],
    mistakes: [
      "Keep your eyes on the kettlebell the whole time.",
      "Push your hip out first; don't just fold sideways.",
      "Keep the overhead arm locked straight."
    ],
    setupNote: "Advanced: practice with no weight until the pattern feels smooth."
  },
  {
    slug: "machine-ab-crunch",
    appId: "machine_ab_crunch",
    name: "Machine Ab Crunch",
    group: "Core",
    equipment: "Machine",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/machine-crunch.mp4",
    posterUrl: "/video/exercises/machine-crunch-poster.webp",
    tagline: "Guided crunch machine with adjustable weight",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      }
    ],
    steps: [
      "Set the seat so pads sit at chest height; pick light weight.",
      "Grip the handles and crunch your ribs toward your hips.",
      "Pause briefly, then return slowly until your abs feel stretched."
    ],
    mistakes: [
      "Curl your spine; don't hinge at the hips.",
      "Resist the return; don't let the weight snap back.",
      "Breathe out as you crunch down."
    ],
    setupNote: "Start with the lightest plate; form first, weight later."
  },
  {
    slug: "mountain-climber",
    appId: "mountain_climber",
    name: "Mountain Climber",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/mountain-climber.mp4",
    posterUrl: "/video/exercises/mountain-climber-poster.webp",
    tagline: "Running knees in a plank; core plus cardio",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "secondary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Start in a push-up plank, hands under shoulders, body straight.",
      "Drive one knee toward your chest, then quickly swap legs.",
      "Keep alternating at a steady pace, hips staying level."
    ],
    mistakes: [
      "Keep hips level with your shoulders.",
      "Start slow; speed comes after form.",
      "Press the floor away so your shoulders stay solid."
    ],
    setupNote: "Go slower than you think; rhythm beats speed."
  },
  {
    slug: "pallof-press",
    appId: "pallof_press",
    name: "Pallof Press",
    group: "Core",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/pallof-press.mp4",
    posterUrl: "/video/exercises/pallof-press-poster.webp",
    tagline: "Hold steady while the cable tries to twist you",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      }
    ],
    steps: [
      "Set a handle at chest height; stand side-on, light weight.",
      "Hold the handle at your chest with both hands.",
      "Press straight out until your arms are long.",
      "Hold a beat, resisting the twist; return and switch sides."
    ],
    mistakes: [
      "Keep hips and shoulders facing straight ahead.",
      "Press straight out, not toward the machine.",
      "Brace your core before each press."
    ],
    setupNote: "Light weight is correct; the wobble is the exercise."
  },
  {
    slug: "plank",
    appId: "plank",
    name: "Plank",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: true,
    videoUrl: "/video/exercises/front-plank.mp4",
    posterUrl: "/video/exercises/front-plank-poster.webp",
    tagline: "Hold your body straight to build core endurance",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "obliques",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      }
    ],
    steps: [
      "Place forearms on a mat, elbows under shoulders, legs stretched back.",
      "Lift your hips so your body forms one straight line.",
      "Squeeze your abs and glutes, eyes on the floor.",
      "Hold for 20-30 seconds, breathing steadily."
    ],
    mistakes: [
      "Keep your hips level with your shoulders.",
      "Look at the floor to keep your neck relaxed.",
      "Breathe steadily instead of holding your breath."
    ],
    setupNote: "A mat under your forearms makes the hold far more comfortable."
  },
  {
    slug: "russian-twist",
    appId: "russian_twist",
    name: "Russian Twist",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/bodyweight-russian-twist.mp4",
    posterUrl: "/video/exercises/bodyweight-russian-twist-poster.webp",
    tagline: "Rotate side to side to work your obliques",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Sit on a mat, knees bent, heels resting lightly on the floor.",
      "Lean back a little until you feel your abs switch on.",
      "Rotate your torso to one side, hands together, then the other.",
      "Keep alternating sides at a slow, steady pace."
    ],
    mistakes: [
      "Turn your shoulders, not just your arms.",
      "Keep your back long instead of rounding it.",
      "Move slowly; rushing takes the work away from your core."
    ],
    setupNote: "Start with no weight; add a light dumbbell once it feels easy."
  },
  {
    slug: "side-plank",
    appId: "side_plank",
    name: "Side Plank",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: true,
    videoUrl: "/video/exercises/elbow-side-plank.mp4",
    posterUrl: "/video/exercises/elbow-side-plank-poster.webp",
    tagline: "Hold sideways to strengthen the sides of your core",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "abductors",
        role: "secondary"
      }
    ],
    steps: [
      "Lie on your side on a mat, elbow under your shoulder.",
      "Stack your feet and lift your hips off the floor.",
      "Keep your body in one straight line, top hand on hip.",
      "Hold for 15-20 seconds, then switch sides."
    ],
    mistakes: [
      "Lift your hips until your body makes a straight line.",
      "Keep your elbow directly under your shoulder.",
      "Drop to your knees if the hold feels too hard."
    ],
    setupNote: "The knees-down version is a great place to start."
  },
  {
    slug: "superman",
    appId: "superman",
    name: "Superman",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/supermans.mp4",
    posterUrl: "/video/exercises/supermans-poster.webp",
    tagline: "Lift arms and legs to strengthen your lower back",
    muscles: [
      {
        muscle: "lower-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Lie face down on a mat, arms stretched out in front.",
      "Lift your arms, chest, and legs a few inches up.",
      "Pause for a second at the top, then lower slowly."
    ],
    mistakes: [
      "Lift gently; a small height is enough.",
      "Keep your eyes on the floor to protect your neck.",
      "Lower with control instead of dropping."
    ],
    setupNote: "A mat keeps your hips comfortable."
  },
  {
    slug: "toes-to-bar",
    appId: "toes_to_bar",
    name: "Toes-to-Bar",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/toes-to-bar.mp4",
    posterUrl: "/video/exercises/toes-to-bar-poster.webp",
    tagline: "Hang from a bar and raise your toes to it",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "lats",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Hang from a pull-up bar with a firm shoulder-width grip.",
      "Tighten your abs and curl your hips as your legs rise.",
      "Bring your toes to the bar, or as high as possible.",
      "Lower your legs slowly without swinging."
    ],
    mistakes: [
      "Lower slowly to keep your body from swinging.",
      "Bend your knees if straight legs are too hard.",
      "Curl your hips up instead of only lifting your legs."
    ],
    setupNote: "Master hanging knee raises first; this demands real grip and core strength."
  },
  {
    slug: "v-up",
    appId: "v_up",
    name: "V-Up",
    group: "Core",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/v-up.mp4",
    posterUrl: "/video/exercises/v-up-poster.webp",
    tagline: "Fold your body into a V to challenge your abs",
    muscles: [
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "hip-flexors",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Lie flat on a mat, arms overhead, legs straight.",
      "Lift your legs and torso together, reaching toward your toes.",
      "Touch your shins or toes at the top.",
      "Lower back down slowly with control."
    ],
    mistakes: [
      "Reach for your shins if your toes feel far away.",
      "Lower slowly instead of flopping back down.",
      "Keep your legs as straight as is comfortable."
    ],
    setupNote: "Tuck your chin slightly to keep your neck relaxed."
  },
  {
    slug: "woodchop",
    appId: "woodchop",
    name: "Woodchop",
    group: "Core",
    equipment: "Cable",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/cable-standing-low-to-high-wood-chopper.mp4",
    posterUrl: "/video/exercises/cable-standing-low-to-high-wood-chopper-poster.webp",
    tagline: "Pull the cable across your body like chopping wood",
    muscles: [
      {
        muscle: "obliques",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      }
    ],
    steps: [
      "Set the pulley to the top position and pick a light weight.",
      "Stand side-on, grab the handle with both hands, arms long.",
      "Pull the handle down and across to your opposite hip.",
      "Return slowly, finish your reps, then switch sides."
    ],
    mistakes: [
      "Rotate from your torso, not just your arms.",
      "Let your back foot pivot as you turn.",
      "Control the handle on the way back up."
    ],
    setupNote: "High pulley, light weight; this move rewards control over load."
  },
  {
    slug: "burpee",
    appId: "burpee",
    name: "Burpee",
    group: "Full Body",
    equipment: "Bodyweight",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/burpee.mp4",
    posterUrl: "/video/exercises/burpee-poster.webp",
    tagline: "A squat, plank, and jump strung into one move.",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Find open floor space and stand with feet shoulder-width apart.",
      "Crouch, place hands on the floor, and step or jump back to plank.",
      "Lower chest to the floor, then push back up.",
      "Jump feet toward hands, stand, and jump straight up."
    ],
    mistakes: [
      "Step feet back instead of jumping if your lower back sags.",
      "Keep hips level in the plank, not piked or drooping.",
      "Land each jump softly with bent knees."
    ],
    setupNote: "Clear enough floor space for a full plank."
  },
  {
    slug: "clean-and-press",
    appId: "clean_and_press",
    name: "Clean and Press",
    group: "Full Body",
    equipment: "Barbell",
    difficulty: "advanced",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-clean-and-press.mp4",
    posterUrl: "/video/exercises/barbell-clean-and-press-poster.webp",
    tagline: "Lift a barbell from floor to overhead in two moves.",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "traps",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Load a light barbell on the floor and stand with feet hip-width.",
      "Grip just outside your legs, flatten your back, and pull explosively upward.",
      "Shrug and pull under, catching the bar on your front shoulders.",
      "Press the bar straight overhead, then lower it under control."
    ],
    mistakes: [
      "Keep the bar close to your body on the way up.",
      "Set a flat back before every rep.",
      "Catch with elbows forward, not pointing down.",
      "Press only after you are standing fully upright."
    ],
    setupNote: "Learn this with an empty bar or a coach first."
  },
  {
    slug: "kettlebell-swing",
    appId: "kettlebell_swing",
    name: "Kettlebell Swing",
    group: "Full Body",
    equipment: "Kettlebell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/kettlebell-swing.mp4",
    posterUrl: "/video/exercises/kettlebell-swing-poster.webp",
    tagline: "Snap your hips to swing the bell to chest height.",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "lower-back",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Set a moderate kettlebell a foot in front of your feet.",
      "Hinge at the hips, grip the handle, and hike it between your legs.",
      "Snap hips forward so the bell floats to chest height.",
      "Let it swing back and repeat in one smooth rhythm."
    ],
    mistakes: [
      "Drive with your hips, not your arms.",
      "Hinge like a deadlift, not a squat.",
      "Keep your back flat from start to finish.",
      "Stop the swing at chest height, not overhead."
    ],
    setupNote: "Choose a bell heavy enough that momentum does the work."
  },
  {
    slug: "push-jerk",
    appId: "push_jerk",
    name: "Push Jerk",
    group: "Full Body",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/push-jerk.mp4",
    posterUrl: "/video/exercises/push-jerk-poster.webp",
    tagline: "Use leg drive to send a barbell overhead.",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Rack a light barbell at shoulder height and grip just outside shoulders.",
      "Stand tall with the bar on your front shoulders, elbows slightly forward.",
      "Dip a few inches, then drive up hard through your legs.",
      "Punch under the bar, lock arms overhead, and stand up."
    ],
    mistakes: [
      "Keep the dip shallow and straight down.",
      "Keep heels down until the drive finishes.",
      "Finish with biceps by your ears, bar over midfoot.",
      "Lower to your shoulders with soft knees."
    ],
    setupNote: "Learn the dip and drive with an empty bar first."
  },
  {
    slug: "thruster",
    appId: "thruster",
    name: "Thruster",
    group: "Full Body",
    equipment: "Barbell",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/barbell-thruster.mp4",
    posterUrl: "/video/exercises/barbell-thruster-poster.webp",
    tagline: "A front squat that flows into an overhead press.",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Rack a light barbell at shoulder height and take a shoulder-width grip.",
      "Rest the bar on your front shoulders and squat to parallel.",
      "Drive up fast and press the bar overhead in one motion.",
      "Lower the bar to your shoulders and flow into the next rep."
    ],
    mistakes: [
      "Keep elbows up so the bar rests on your shoulders.",
      "Use your leg drive to start the press.",
      "Reach parallel depth before driving up.",
      "Keep your chest tall out of the bottom."
    ],
    setupNote: "Start with an empty bar to learn the rhythm."
  },
  {
    slug: "wall-ball",
    appId: "wall_ball",
    name: "Wall Ball",
    group: "Full Body",
    equipment: "Other",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/wall-ball.mp4",
    posterUrl: "/video/exercises/wall-ball-poster.webp",
    tagline: "Squat and throw a medicine ball at a wall target.",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Grab a light medicine ball and stand an arm's length from a wall.",
      "Hold the ball at your chest and squat to parallel.",
      "Drive up and throw the ball at a target about ten feet up.",
      "Catch it as it drops and sink straight into the next squat."
    ],
    mistakes: [
      "Throw with your legs, not just your arms.",
      "Hit parallel depth on every rep.",
      "Catch the ball high and let it ride down with you."
    ],
    setupNote: "Choose a light ball you can throw ten feet up easily."
  },
  {
    slug: "assault-bike",
    appId: "assault_bike",
    name: "Assault Bike",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/assault-bike.mp4",
    posterUrl: "/video/exercises/assault-bike-poster.webp",
    tagline: "Arms and legs together for a full-body burn",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "chest",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Set seat height so your knee stays slightly bent at the bottom.",
      "Pedal while pushing and pulling the handles — arms and legs together.",
      "Settle into a pace where you can still speak short sentences.",
      "Ride 5-10 minutes, easing off whenever your breathing runs away."
    ],
    mistakes: [
      "Sit tall instead of hunching over the handles",
      "Let your arms share the work, not just your legs",
      "Start slower than feels impressive — this bike ramps up fast"
    ],
    setupNote: "Seat height: slight knee bend at the pedal's farthest point"
  },
  {
    slug: "battle-ropes",
    appId: "battle_ropes",
    name: "Battle Ropes",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/battle-ropes.mp4",
    posterUrl: "/video/exercises/battle-ropes-poster.webp",
    tagline: "Big waves, big effort, easy on the joints",
    muscles: [
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Grab one rope end in each hand and step back until it sags slightly.",
      "Bend your knees slightly and keep your chest up.",
      "Pump your arms up and down to send alternating waves down the rope.",
      "Work 20-30 seconds, then rest about the same — that's one round."
    ],
    mistakes: [
      "Stay in a slight squat the whole time",
      "Drive the waves with your arms, not your whole torso",
      "Keep breathing steadily through every wave"
    ],
    setupNote: "Leave a little sag in the rope — it makes better waves"
  },
  {
    slug: "elliptical",
    appId: "elliptical",
    name: "Elliptical",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/elliptical.mp4",
    posterUrl: "/video/exercises/elliptical-poster.webp",
    tagline: "Smooth, low-impact cardio that's easy on the knees",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Step on, hold the moving handles, and set resistance low to start.",
      "Push through your whole foot in a smooth cycling motion.",
      "Push and pull the handles so your arms share the work.",
      "Aim for 10-20 minutes at a pace where talking stays easy."
    ],
    mistakes: [
      "Stand tall instead of leaning on the console",
      "Keep your heels down — tiptoes tire your calves fast",
      "Face forward with level hips, no side-to-side rocking"
    ],
    setupNote: "Start at low resistance; add only once the motion feels smooth"
  },
  {
    slug: "hiit-intervals",
    appId: "hiit_intervals",
    name: "HIIT Intervals",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/running-intervals.mp4",
    posterUrl: "/video/exercises/running-intervals-poster.webp",
    tagline: "Short hard bursts, real rest, big fitness payoff",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Pick one machine you know well and warm up 3-5 minutes easy.",
      "Push hard for 30 seconds — breathing heavy, not all-out.",
      "Recover easy for 60-90 seconds until your breath settles.",
      "Repeat 6-8 rounds, then cool down a few minutes."
    ],
    mistakes: [
      "Start at 80 percent effort, not 100",
      "Take the full rest — it powers the next round",
      "Warm up fully before the first hard burst"
    ],
    setupNote: "New to intervals? Use a bike — the safest place to push"
  },
  {
    slug: "jump-rope",
    appId: "jump_rope",
    name: "Jump Rope",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/jump-rope.mp4",
    posterUrl: "/video/exercises/jump-rope-poster.webp",
    tagline: "Light, quick cardio you can do anywhere",
    muscles: [
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Size the rope: stand on its middle, handles reach your armpits.",
      "Jump about an inch off the floor on the balls of your feet.",
      "Spin the rope from your wrists, elbows tucked at your sides.",
      "Go 30-60 seconds, rest, repeat — trips are part of learning."
    ],
    mistakes: [
      "Jump small — an inch of air is plenty",
      "Turn the rope with your wrists, not whole arms",
      "Land softly with a slight bend in your knees"
    ],
    setupNote: "Rope length: stand on the middle, handles reach your armpits"
  },
  {
    slug: "outdoor-run",
    appId: "outdoor_run",
    name: "Outdoor Run",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/long-run.mp4",
    posterUrl: "/video/exercises/long-run-poster.webp",
    tagline: "The simplest cardio there is — one step at a time",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a flat, familiar route and start with a 5-minute brisk walk.",
      "Ease into a jog slow enough to hold a conversation.",
      "Take short, quick steps that land under your body, not out front.",
      "Walk whenever you need — walk-run mixes still count as running."
    ],
    mistakes: [
      "Slow down until talking feels possible",
      "Land under your hips with short strides",
      "Relax your shoulders and hands — tension wastes energy"
    ],
    setupNote: "Comfortable shoes and a flat route matter more than pace"
  },
  {
    slug: "rower",
    appId: "rower",
    name: "Rower",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/rowing-machine-steady-state.mp4",
    posterUrl: "/video/exercises/rowing-machine-steady-state-poster.webp",
    tagline: "Full-body cardio powered mostly by your legs",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "biceps",
        role: "secondary"
      }
    ],
    steps: [
      "Set the damper to 3-4, strap your feet in, grip the handle lightly.",
      "Push with your legs first, then lean back, then pull the handle in.",
      "Return in reverse: arms out, lean forward, then bend your knees.",
      "Row easy for 5-10 minutes — smooth beats fast."
    ],
    mistakes: [
      "Drive with your legs first; arms finish the stroke",
      "Keep the damper at 3-4 — higher isn't better",
      "Keep your back long, hinging from the hips"
    ],
    setupNote: "Damper at 3-4 — it's airflow, not a difficulty level"
  },
  {
    slug: "shuttle-run",
    appId: "shuttle_run",
    name: "Shuttle Run",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/running-intervals.mp4",
    posterUrl: "/video/exercises/running-intervals-poster.webp",
    tagline: "Short runs with quick turns — speed plus agility",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "adductors",
        role: "secondary"
      }
    ],
    steps: [
      "Set two markers 10-15 meters apart on clear, grippy floor.",
      "Run to the far marker, touch the line, and turn.",
      "Sink your hips and shorten your steps as you slow for each turn.",
      "Do 4-6 runs, rest fully, repeat for 3-4 rounds."
    ],
    mistakes: [
      "Brake early over several steps, not one",
      "Turn with bent knees and low hips",
      "Start at three-quarter speed until turns feel controlled"
    ],
    setupNote: "Grippy shoes and a dry floor — the turns demand traction"
  },
  {
    slug: "ski-erg",
    appId: "ski_erg",
    name: "Ski Erg",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/ski-erg.mp4",
    posterUrl: "/video/exercises/ski-erg-poster.webp",
    tagline: "Cardio for your arms, back, and core",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      },
      {
        muscle: "abs",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      }
    ],
    steps: [
      "Set the damper to 3-4 and reach up to grab both handles.",
      "Pull the handles down past your hips as you hinge forward.",
      "Stand back up tall as the handles rise, arms following.",
      "Find a steady rhythm for 5-10 minutes of easy pulls."
    ],
    mistakes: [
      "Use your whole body, not just your arms",
      "Hinge from your hips and keep your back long",
      "Relax on the way up — power goes into the pull"
    ],
    setupNote: "Stand a small step back so the handles clear your head"
  },
  {
    slug: "sled-pull",
    appId: "sled_pull",
    name: "Sled Pull",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/sled-pull.mp4",
    posterUrl: "/video/exercises/sled-pull-poster.webp",
    tagline: "Drag a sled backward — hard work, zero impact",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "forearms",
        role: "secondary"
      },
      {
        muscle: "upper-back",
        role: "secondary"
      }
    ],
    steps: [
      "Load the sled light, grab the straps, and face the sled.",
      "Walk backward with small steps, arms straight, chest up.",
      "Push the floor away with each step, knees staying bent.",
      "Pull 15-20 meters, rest, and repeat for 4-6 trips."
    ],
    mistakes: [
      "Stay low with bent knees the whole trip",
      "Keep your arms long — your legs do the pulling",
      "Pick a weight you can move without jerking"
    ],
    setupNote: "Start lighter than feels fair — sleds get heavy fast"
  },
  {
    slug: "sled-push",
    appId: "sled_push",
    name: "Sled Push",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/sled-push.mp4",
    posterUrl: "/video/exercises/sled-push-poster.webp",
    tagline: "Push a heavy sled — all effort, no impact",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      }
    ],
    steps: [
      "Load the sled light and grip the poles at chest height.",
      "Lean into it with straight arms, body in one line.",
      "Drive with short, powerful steps, pushing the floor behind you.",
      "Push 15-20 meters, rest fully, repeat for 4-6 trips."
    ],
    mistakes: [
      "Take small steps — big strides stall the sled",
      "Keep your arms stiff so your legs deliver the push",
      "Rest fully between trips"
    ],
    setupNote: "Go lighter than you think — a moving sled beats a stuck one"
  },
  {
    slug: "sprints",
    appId: "sprints",
    name: "Sprints",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/running-intervals.mp4",
    posterUrl: "/video/exercises/running-intervals-poster.webp",
    tagline: "Short, fast runs with full rest between",
    muscles: [
      {
        muscle: "hamstrings",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Warm up 5-10 minutes with easy jogging and a few faster strides.",
      "Run fast — about 80 percent effort — for 10-15 seconds.",
      "Walk back slowly and rest until you feel fully recovered.",
      "Do 4-6 sprints, stopping while your form still feels sharp."
    ],
    mistakes: [
      "Cap effort near 80 percent for your first sessions",
      "Rest 1-2 minutes between runs — recovery makes better sprints",
      "Warm up until you're sweating before the first sprint"
    ],
    setupNote: "Hamstrings need a real warm-up — never sprint cold"
  },
  {
    slug: "stairmaster",
    appId: "stairmaster",
    name: "Stairmaster",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/stair-climber.mp4",
    posterUrl: "/video/exercises/stair-climber-poster.webp",
    tagline: "Steady stair climbing for legs and lungs",
    muscles: [
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "secondary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Start at a low level — 4-6 — with fingertips resting on the rails.",
      "Place your whole foot on each step and stand tall.",
      "Push through your heel to feel your glutes working.",
      "Climb 10-15 minutes, lowering the level anytime it runs away."
    ],
    mistakes: [
      "Use the rails for balance only, not body weight",
      "Stand tall instead of hunching over the console",
      "Put your whole foot on the step, not just toes"
    ],
    setupNote: "Start slower than you'd guess — level 5 is honest work"
  },
  {
    slug: "stationary-bike",
    appId: "stationary_bike",
    name: "Stationary Bike",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/indoor-cycling-spin.mp4",
    posterUrl: "/video/exercises/indoor-cycling-spin-poster.webp",
    tagline: "The gentlest way into cardio",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "glutes",
        role: "secondary"
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Set seat height so your knee stays slightly bent at the bottom.",
      "Pedal at an easy resistance where your legs spin smoothly.",
      "Add small amounts of resistance until it feels like gentle work.",
      "Ride 10-20 minutes at a pace where you could chat."
    ],
    mistakes: [
      "Keep a light grip and relaxed shoulders",
      "Pedal in smooth circles, not stomping downstrokes",
      "Use enough resistance to feel gentle pushback"
    ],
    setupNote: "Seat height decides comfort — slight knee bend at the bottom"
  },
  {
    slug: "swim",
    appId: "swim",
    name: "Swim",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "intermediate",
    isTimer: false,
    videoUrl: "/video/exercises/freestyle-swim.mp4",
    posterUrl: "/video/exercises/freestyle-swim-poster.webp",
    tagline: "Full-body cardio that is easy on your joints",
    muscles: [
      {
        muscle: "lats",
        role: "primary"
      },
      {
        muscle: "upper-back",
        role: "primary"
      },
      {
        muscle: "front-delts",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "secondary"
      },
      {
        muscle: "abs",
        role: "secondary"
      },
      {
        muscle: "quads",
        role: "secondary"
      }
    ],
    steps: [
      "Pick a free lane, put on goggles, and ease into the water.",
      "Push off gently and swim easy freestyle, breathing every two or three strokes.",
      "Rest at the wall whenever you need — short lengths are fine.",
      "Build up to 10-20 minutes of relaxed swimming, resting between lengths."
    ],
    mistakes: [
      "Breathe out slowly underwater instead of holding your breath",
      "Keep strokes long and relaxed, not fast and splashy",
      "Look down at the pool floor to keep your hips high",
      "Rest as often as you need — easy pace beats distance"
    ],
    setupNote: "Choose a quiet lane that matches your speed"
  },
  {
    slug: "treadmill",
    appId: "treadmill",
    name: "Treadmill",
    group: "Cardio",
    equipment: "Cardio",
    difficulty: "beginner",
    isTimer: false,
    videoUrl: "/video/exercises/treadmill-run.mp4",
    posterUrl: "/video/exercises/treadmill-run-poster.webp",
    tagline: "Walk or run indoors at your own pace",
    muscles: [
      {
        muscle: "quads",
        role: "primary"
      },
      {
        muscle: "glutes",
        role: "primary"
      },
      {
        muscle: "calves",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
      },
      {
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Step on, clip the safety key to your shirt, and press start.",
      "Begin walking at an easy pace, around 2-3 mph.",
      "Add a little speed or incline only when it feels comfortable.",
      "Walk 10-20 minutes, then slow down gradually before stepping off."
    ],
    mistakes: [
      "Walk hands-free instead of gripping the rails",
      "Stay near the middle of the belt, not the back",
      "Look ahead, not down at your feet",
      "Slow the belt fully before you step off"
    ],
    setupNote: "Clip the safety key on before starting the belt"
  }
];

export const getAppExercise = (key: string | undefined): AppExercise | undefined =>
  APP_EXERCISES.find((e) => e.slug === key || e.appId === key);

/* ------- Hand-maintained overlays — safe to edit, survives regeneration ------- */

/** Exercises removed from the app → the page that replaces them. Old tags and
 *  links keep working: vercel.json 308s the id form at the edge, and
 *  ExercisePage consults this map for SPA navigation + local dev (where
 *  vercel.json doesn't run). */
export const EXERCISE_REDIRECTS: Record<string, string> = {
  // Pec Deck and Machine Fly were the same machine + movement and shipped the
  // exact same clip; the app kept Machine Fly.
  pec_deck: "machine_fly",
  "pec-deck": "machine_fly",
};

/** Two-limb base pages that offer a 1-limb / 2-limb toggle. The single-limb
 *  exercise is separate in the app with its own page — the toggle just swaps
 *  its title + animation in place on the base page. Keyed by base appId.
 *  Hip Thrust + Machine Hip Thrust share one single-leg clip, and both glute
 *  bridges share one — intentional. Dumbbell Row and Dumbbell Shoulder Press
 *  deliberately get NO toggle: their one-arm versions are standalone
 *  exercises. */
export interface LimbToggle {
  /** Picks the toggle labels: "2 Arms / 1 Arm" or "2 Legs / 1 Leg". */
  limb: "arm" | "leg";
  /** appId of the single-limb variant to swap in. */
  singleId: string;
}

export const LIMB_TOGGLES: Record<string, LimbToggle> = {
  landmine_press: { limb: "arm", singleId: "single_arm_landmine_press" },
  cable_overhead_tricep: { limb: "arm", singleId: "single_arm_overhead_cable_ext" },
  standing_calf_raise: { limb: "leg", singleId: "single_leg_calf_raise" },
  bodyweight_glute_bridge: { limb: "leg", singleId: "single_leg_glute_bridge" },
  glute_bridge: { limb: "leg", singleId: "single_leg_glute_bridge" }, // Barbell Glute Bridge
  hip_thrust: { limb: "leg", singleId: "single_leg_hip_thrust" },
  machine_hip_thrust: { limb: "leg", singleId: "single_leg_hip_thrust" },
  romanian_deadlift: { limb: "leg", singleId: "single_leg_rdl" },
};
