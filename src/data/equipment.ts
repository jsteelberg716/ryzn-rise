// Equipment content for RYZN tag pages (/equipment/:slug).
// This file is the content source until the Supabase tables exist —
// keep the shape aligned with the planned `equipment` table so rows
// can be lifted straight into the DB later.

export type MuscleRole = "primary" | "secondary";

export interface EquipmentMuscle {
  muscle: string;
  role: MuscleRole;
}

/** The guide content shown for one movement — shared by single-machine
    pages and each exercise inside a multi-exercise station. */
export interface ExerciseContent {
  name: string;
  tagline: string;
  muscles: EquipmentMuscle[];
  steps: string[];
  mistakes: string[];
  setupNote: string;
  /** Set when Jack's demo animation for this movement is ready. */
  videoUrl?: string;
  posterUrl?: string;
}

export interface Exercise extends ExerciseContent {
  slug: string;
}

export interface Equipment extends ExerciseContent {
  slug: string;
  category: "machine" | "cable" | "free-weight" | "bodyweight";
  /** Present on stations (dumbbells, barbell, cables, mat): the visitor
      picks what they're doing and the guide swaps to that exercise. */
  exercises?: Exercise[];
}

/* Muscle-group filter for station pages: an exercise belongs to a group
   if any PRIMARY muscle falls in it. */
export type MuscleGroup = "chest" | "back" | "shoulders" | "arms" | "legs" | "core";

export const GROUP_LABELS: Record<MuscleGroup, string> = {
  chest: "Chest",
  back: "Back",
  shoulders: "Shoulders",
  arms: "Arms",
  legs: "Legs",
  core: "Core",
};

export const MUSCLE_TO_GROUP: Record<string, MuscleGroup> = {
  chest: "chest",
  lats: "back",
  "upper-back": "back",
  traps: "back",
  "lower-back": "back",
  "front-delts": "shoulders",
  "side-delts": "shoulders",
  "rear-delts": "shoulders",
  biceps: "arms",
  triceps: "arms",
  forearms: "arms",
  quads: "legs",
  hamstrings: "legs",
  glutes: "legs",
  calves: "legs",
  adductors: "legs",
  abductors: "legs",
  "hip-flexors": "legs",
  abs: "core",
  obliques: "core",
};

export const exerciseGroups = (ex: ExerciseContent): MuscleGroup[] => [
  ...new Set(
    ex.muscles
      .filter((m) => m.role === "primary")
      .map((m) => MUSCLE_TO_GROUP[m.muscle])
      .filter(Boolean),
  ),
];

export const EQUIPMENT: Equipment[] = [
  {
    slug: "lat-pulldown",
    name: "Lat Pulldown",
    category: "cable",
    tagline: "Builds a wider back by pulling the bar down.",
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
      "Set the thigh pad so your legs fit snugly under it.",
      "Grab the bar a bit wider than your shoulders.",
      "Sit tall, lean back slightly, and pull the bar to your chest.",
      "Let the bar rise slowly until your arms are straight."
    ],
    mistakes: [
      "Pull the bar to your upper chest, not behind your neck.",
      "Let your arms straighten fully at the top of each rep.",
      "Lead with your elbows, not your hands.",
      "Choose a lighter weight if you find yourself leaning way back."
    ],
    setupNote: "Thigh pad snug on your legs so you don't lift off."
  },
  {
    slug: "seated-cable-row",
    name: "Seated Cable Row",
    category: "cable",
    tagline: "Builds your mid-back by pulling weight toward you.",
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
      },
      {
        muscle: "forearms",
        role: "secondary"
      }
    ],
    steps: [
      "Sit with feet on the platform, knees slightly bent.",
      "Grab the handle and sit up tall, arms stretched forward.",
      "Pull the handle to your stomach, squeezing your shoulder blades together.",
      "Return slowly until your arms are straight again."
    ],
    mistakes: [
      "Sit tall — lean back only slightly as you pull.",
      "Keep your shoulders down, away from your ears.",
      "Drive your elbows back instead of yanking with your hands.",
      "Keep your knees slightly bent, not locked."
    ],
    setupNote: "Feet flat on the platform, knees slightly bent before you grab."
  },
  {
    slug: "assisted-pullup",
    name: "Assisted Pull-Up & Dip Machine",
    category: "machine",
    tagline: "Helps you do pull-ups and dips with support.",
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
      "Choose your weight — a heavier stack gives more help.",
      "Kneel on the pad and grip the overhead handles.",
      "Pull up until your chin reaches your hands, then lower slowly.",
      "Use the lower handles the same way to do dips."
    ],
    mistakes: [
      "Add weight for more help — it works opposite to other machines.",
      "Lower yourself slowly instead of dropping down.",
      "Keep your shoulders down as you hang.",
      "Hold the handles while getting on and off the pad."
    ],
    setupNote: "More pin weight means more help, not less."
  },
  {
    slug: "cable-crossover",
    name: "Cable Crossover / Functional Trainer",
    category: "cable",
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
        muscle: "abs",
        role: "secondary"
      }
    ],
    steps: [
      "Set both pulleys to shoulder height and pick a light weight.",
      "Hold a handle in each hand, step forward, one foot ahead.",
      "Bring your hands together in front of your chest, elbows slightly bent.",
      "Open your arms back out slowly until you feel a stretch."
    ],
    mistakes: [
      "Keep a slight bend in your elbows the whole time.",
      "Go lighter than you think — control beats heavy here.",
      "Squeeze your chest at the middle instead of rushing."
    ],
    setupNote: "Set both pulleys even, about shoulder height to start.",
    tagline: "7 exercises — tap what you're doing.",
    exercises: [
      {
        slug: "cable-chest-fly",
        name: "Cable Chest Fly",
        tagline: "Squeezes your chest with smooth, constant tension.",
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
          "Set both pulleys to chest height and pick a light weight.",
          "Grab a handle in each hand and step forward into a split stance.",
          "Bring your hands together in front of your chest, elbows slightly bent.",
          "Open your arms wide slowly, then squeeze them back together."
        ],
        mistakes: [
          "Keep a soft bend in your elbows the whole time.",
          "Open only until you feel a gentle chest stretch.",
          "Squeeze together slowly — no clapping the handles."
        ],
        setupNote: "Both pulleys at chest height; lighter than you think."
      },
      {
        slug: "tricep-pushdown",
        name: "Tricep Pushdown",
        tagline: "Works the back of your arms, simple and safe.",
        muscles: [
          {
            muscle: "triceps",
            role: "primary"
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
          "Set the pulley to the top and attach the rope.",
          "Grab the rope and tuck your elbows tight to your sides.",
          "Push your hands down until your arms are straight.",
          "Let the rope rise slowly until your forearms are level."
        ],
        mistakes: [
          "Keep your elbows glued to your sides.",
          "Stand tall instead of leaning your body weight onto it.",
          "Control the rise — don't let the weight snap back up."
        ],
        setupNote: "Top pulley with the rope; start light, it fatigues fast."
      },
      {
        slug: "cable-curl",
        name: "Cable Bicep Curl",
        tagline: "Builds your biceps with steady cable tension.",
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
          "Set the pulley to the bottom and attach the bar.",
          "Grab it palms up and stand tall, elbows at your sides.",
          "Curl the bar up to your shoulders, elbows staying put.",
          "Lower slowly until your arms are fully straight."
        ],
        mistakes: [
          "Keep elbows pinned — only your forearms should move.",
          "Lower with control instead of letting the weight drop.",
          "Stay upright; no leaning back to swing it up."
        ],
        setupNote: "Bottom pulley; step back a little so the cable stays taut."
      },
      {
        slug: "face-pull",
        name: "Face Pull",
        tagline: "Balances your shoulders by working the muscles behind them.",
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
          },
          {
            muscle: "biceps",
            role: "secondary"
          }
        ],
        steps: [
          "Set the pulley at face height and clip on the rope.",
          "Grab the rope ends and step back until your arms are straight.",
          "Pull toward your face, elbows high and flaring out wide.",
          "Return slowly until your arms are straight again."
        ],
        mistakes: [
          "Lead with your elbows, not your hands.",
          "Keep shoulders down, away from your ears.",
          "Go light — smooth reps beat heavy yanks."
        ],
        setupNote: "Rope attachment at face height; this move rewards going light."
      },
      {
        slug: "straight-arm-pulldown",
        name: "Straight-Arm Pulldown",
        tagline: "Teaches your lats to work without tiring your arms.",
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
          "Set the pulley high and grab the bar, arms straight.",
          "Step back and lean slightly forward from your hips.",
          "Sweep the bar down to your thighs, arms staying long.",
          "Let it rise slowly until you feel a stretch overhead."
        ],
        mistakes: [
          "Keep arms nearly straight — this isn't a pushdown.",
          "Move from your shoulders, not by crunching your torso.",
          "Let the stretch happen at the top; don't rush it."
        ],
        setupNote: "High pulley with a straight bar or rope; go light first."
      },
      {
        slug: "cable-lateral-raise",
        name: "Cable Lateral Raise",
        tagline: "Rounds out your shoulders with a light, controlled raise.",
        muscles: [
          {
            muscle: "side-delts",
            role: "primary"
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
          "Set the pulley to the lowest point and grab the handle.",
          "Stand sideways so the cable runs across your body.",
          "Raise your arm out to the side to shoulder height.",
          "Lower slowly back to your hip; finish reps, then switch sides."
        ],
        mistakes: [
          "Stop at shoulder height — no higher.",
          "Lead with your elbow, keeping a slight bend.",
          "Pick the lightest setting first; this one surprises people."
        ],
        setupNote: "Lowest pulley; use the hand farther from the machine."
      },
      {
        slug: "cable-kickback",
        name: "Cable Glute Kickback",
        tagline: "Targets your glutes one leg at a time.",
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
          "Set the pulley low and strap the ankle cuff on.",
          "Face the machine and hold it lightly for balance.",
          "Kick that leg straight back, squeezing your glute at the top.",
          "Return slowly; finish your reps, then switch legs."
        ],
        mistakes: [
          "Squeeze the glute back — don't arch your lower back.",
          "Kick low and controlled, not high and fast.",
          "Keep your hips square to the machine."
        ],
        setupNote: "Ankle cuff on the lowest pulley; light weight is plenty."
      }
    ]
  },
  {
    slug: "smith-machine",
    name: "Smith Machine",
    category: "free-weight",
    tagline: "Guides a barbell on rails for squats and presses.",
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
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "secondary"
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
      "Set the bar height and the safety stops for your exercise.",
      "Grip the bar and twist your wrists to unhook it.",
      "Do your reps — the bar only moves straight up and down.",
      "Twist the bar back onto the hooks to rack it."
    ],
    mistakes: [
      "Practice the rack twist before you add any weight.",
      "Set the safety stops just below your lowest position.",
      "Step your feet slightly forward when squatting.",
      "Load and unload plates evenly, one side at a time."
    ],
    setupNote: "Safety stops set just below your lowest point."
  },
  {
    slug: "chest-press",
    name: "Chest Press Machine",
    category: "machine",
    tagline: "Builds your chest by pressing weight away from you.",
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
      "Set the seat so the handles sit at chest height.",
      "Pick a light weight with the pin to start.",
      "Push the handles forward until your arms are almost straight.",
      "Return slowly until your hands are back beside your chest."
    ],
    mistakes: [
      "Keep your back and head against the pad.",
      "Stop just before your elbows lock out.",
      "Lower the weight slowly instead of letting it drop.",
      "Breathe out as you push, in as you return."
    ],
    setupNote: "Seat height so handles line up with mid-chest."
  },
  {
    slug: "pec-deck",
    name: "Pec Deck (Chest Fly)",
    category: "machine",
    tagline: "Squeezes your chest by bringing your arms together.",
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
      "Set the seat so the handles sit at chest level.",
      "Grip the handles with a slight bend in your elbows.",
      "Bring the handles together in front of your chest.",
      "Open back out slowly until you feel a gentle stretch."
    ],
    mistakes: [
      "Keep a soft bend in your elbows throughout.",
      "Open only as far as feels comfortable.",
      "Pause and squeeze for a second when the handles meet.",
      "Keep your shoulders down, away from your ears."
    ],
    setupNote: "Seat height so your arms stay level with your chest."
  },
  {
    slug: "shoulder-press",
    name: "Shoulder Press Machine",
    category: "machine",
    tagline: "Presses weight overhead to build your shoulders.",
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
        muscle: "traps",
        role: "secondary"
      }
    ],
    steps: [
      "Adjust the seat so the handles start near shoulder height.",
      "Grip the handles with your back flat against the pad.",
      "Press up until your arms are nearly straight.",
      "Lower slowly back to the start and repeat."
    ],
    mistakes: [
      "Keep your lower back against the pad.",
      "Stop just short of locking your elbows.",
      "Move smoothly, with no bounce at the bottom.",
      "Choose a weight you can lower with control."
    ],
    setupNote: "Seat height so handles start level with your shoulders."
  },
  {
    slug: "ab-crunch",
    name: "Ab Crunch Machine",
    category: "machine",
    tagline: "Works your abs with a supported crunch.",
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
        muscle: "hip-flexors",
        role: "secondary"
      }
    ],
    steps: [
      "Sit with the pads resting against your upper chest.",
      "Grip the handles and take a breath in.",
      "Curl your chest down toward your hips, breathing out.",
      "Return slowly until you are sitting tall again."
    ],
    mistakes: [
      "Curl with your abs, not by pulling with your arms.",
      "Keep the movement small and controlled.",
      "Breathe out as you crunch down.",
      "Start lighter than you think; abs tire fast."
    ],
    setupNote: "Adjust the seat until the pads rest snug on your chest."
  },
  {
    slug: "back-extension",
    name: "Back Extension",
    category: "bodyweight",
    tagline: "Strengthens your lower back, glutes, and hamstrings.",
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
      "Set the pad so it sits just below your hips.",
      "Hook your heels under the footpads and cross your arms.",
      "Lower your chest down slowly until you feel a stretch.",
      "Lift back up until your body forms a straight line."
    ],
    mistakes: [
      "Rise only until your body is straight, not arched.",
      "Move slowly in both directions.",
      "Keep your neck relaxed; look at the floor.",
      "Add weight only when bodyweight feels easy."
    ],
    setupNote: "Pad top just below your hip bones so you can hinge."
  },
  {
    slug: "leg-press",
    name: "Leg Press",
    category: "machine",
    tagline: "Builds your whole lower body from a supported seat.",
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
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Sit down and place your feet flat, shoulder-width, mid-platform.",
      "Push the platform up slightly and flip the safety handles open.",
      "Lower slowly until your knees bend to about 90 degrees.",
      "Press back up, stopping just short of locking your knees."
    ],
    mistakes: [
      "Stop lowering before your lower back curls off the pad.",
      "Keep your knees in line with your toes.",
      "Keep a soft bend in your knees at the top.",
      "Flip the safety handles back in before you get out."
    ],
    setupNote: "Recline the backrest if your knees hit your chest."
  },
  {
    slug: "leg-extension",
    name: "Leg Extension",
    category: "machine",
    tagline: "Isolates the muscles on the front of your thighs.",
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
      "Sit back with your knees lined up at the seat's front edge.",
      "Hook your ankles behind the roller pad and grip the handles.",
      "Lift the pad smoothly until your legs are straight.",
      "Lower back down slowly without letting the weights touch."
    ],
    mistakes: [
      "Keep your hips down on the seat as you lift.",
      "Lower with control instead of letting the weight drop.",
      "Pause for a second at the top of each rep."
    ],
    setupNote: "Line your knees up with the machine's pivot point."
  },
  {
    slug: "seated-leg-curl",
    name: "Seated Leg Curl",
    category: "machine",
    tagline: "Works the muscles along the back of your thighs.",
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
      "Sit back and lower the thigh pad snug onto your legs.",
      "Rest your ankles on top of the roller pad, legs straight.",
      "Curl your heels down and back as far as they'll go.",
      "Return slowly until your legs are straight again."
    ],
    mistakes: [
      "Keep your back flat against the pad the whole time.",
      "Move slowly on the way back up too.",
      "Let your legs straighten fully between reps."
    ],
    setupNote: "Adjust the seat so your knees line up with the pivot."
  },
  {
    slug: "hip-abduction",
    name: "Hip Abduction Machine",
    category: "machine",
    tagline: "Strengthens your outer hips and glutes.",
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
      "Sit with your back against the pad, feet on the footrests.",
      "Rest your outer thighs against the pads, legs together.",
      "Push your knees apart as wide as feels comfortable.",
      "Bring your legs back together slowly and with control."
    ],
    mistakes: [
      "Sit tall instead of slouching or leaning forward.",
      "Pause briefly at the widest point of each rep.",
      "Choose a weight you can move without bouncing."
    ],
    setupNote: "Use the side lever to set a comfortable starting width."
  },
  {
    slug: "hack-squat",
    name: "Hack Squat",
    category: "machine",
    tagline: "Builds your legs with a squat that supports your back.",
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
      },
      {
        muscle: "calves",
        role: "secondary"
      }
    ],
    steps: [
      "Step in with your back on the pad, shoulders under the pads.",
      "Set your feet shoulder-width apart, around the middle of the platform.",
      "Straighten your legs and turn the safety handles out.",
      "Squat down until your thighs are near parallel, then push up."
    ],
    mistakes: [
      "Keep your heels flat on the platform as you push.",
      "Go only as deep as you can control.",
      "Stop just short of locking your knees at the top.",
      "Keep your knees tracking over your toes."
    ],
    setupNote: "Start with an empty sled — it's heavier than it looks."
  },
  {
    slug: "dumbbells",
    name: "Dumbbell Rack",
    category: "free-weight",
    tagline: "9 exercises — tap what you're doing.",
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
        muscle: "side-delts",
        role: "primary"
      },
      {
        muscle: "chest",
        role: "primary"
      }
    ],
    steps: [
      "Pick an exercise above to see its guide."
    ],
    mistakes: [
      "Pick an exercise above to see its form cues."
    ],
    setupNote: "Choose an exercise to get started.",
    exercises: [
      {
        slug: "goblet-squat",
        name: "Goblet Squat",
        tagline: "The friendliest way to learn squatting.",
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
          },
          {
            muscle: "hamstrings",
            role: "secondary"
          }
        ],
        steps: [
          "Hold one dumbbell vertically against your chest, both hands under the top.",
          "Stand with feet shoulder-width apart, toes turned slightly out.",
          "Sit down slowly until your elbows nearly touch your knees.",
          "Push through your whole foot to stand back up."
        ],
        mistakes: [
          "Keep your heels on the floor the whole time.",
          "Let your knees track over your toes.",
          "Keep your chest up — the dumbbell stays close."
        ],
        setupNote: "Start light — 10 to 20 lbs is plenty at first."
      },
      {
        slug: "db-bench-press",
        name: "Dumbbell Bench Press",
        tagline: "Builds your chest with more freedom than a barbell.",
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
          "Sit on the bench with a dumbbell standing on each thigh.",
          "Lie back and bring the dumbbells up over your chest.",
          "Lower them slowly out to chest level, elbows at 45 degrees.",
          "Press back up until your arms are straight."
        ],
        mistakes: [
          "Lower slowly — no bouncing at the bottom.",
          "Keep your feet flat on the floor.",
          "Keep wrists straight, stacked over your elbows."
        ],
        setupNote: "Pick a weight you could press 15 times easily."
      },
      {
        slug: "db-shoulder-press",
        name: "Dumbbell Shoulder Press",
        tagline: "Presses weight overhead to build strong shoulders.",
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
            muscle: "traps",
            role: "secondary"
          }
        ],
        steps: [
          "Sit on a bench with back support, dumbbells resting on your thighs.",
          "Kick the dumbbells up to shoulder height, palms facing forward.",
          "Press both up until your arms are nearly straight overhead.",
          "Lower slowly back to shoulder height and repeat."
        ],
        mistakes: [
          "Keep your lower back against the pad, not arched.",
          "Lower all the way to shoulder height each rep.",
          "Press evenly — don't let one arm race ahead."
        ],
        setupNote: "Go lighter than you think — shoulders tire fast."
      },
      {
        slug: "db-row",
        name: "One-Arm Dumbbell Row",
        tagline: "Strengthens your back one side at a time.",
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
          "Place your left knee and hand on a flat bench.",
          "Hold a dumbbell in your right hand, arm hanging straight down.",
          "Pull the dumbbell up to your hip, elbow brushing your side.",
          "Lower slowly, finish the set, then switch sides."
        ],
        mistakes: [
          "Keep your back flat, like a tabletop.",
          "Pull with your elbow, not your hand.",
          "Keep shoulders square — don't twist toward the ceiling.",
          "Lower under control instead of dropping it."
        ],
        setupNote: "Use a flat bench and a weight you can control."
      },
      {
        slug: "db-lateral-raise",
        name: "Lateral Raise",
        tagline: "Builds wider shoulders with a small, strict movement.",
        muscles: [
          {
            muscle: "side-delts",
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
          "Grab light dumbbells and stand tall, arms at your sides.",
          "Raise both arms out to the sides, elbows slightly bent.",
          "Stop when your hands reach shoulder height.",
          "Lower slowly — take two seconds on the way down."
        ],
        mistakes: [
          "Keep your shoulders down, away from your ears.",
          "Stop at shoulder height, no higher.",
          "Stand still — if you're swinging, go lighter."
        ],
        setupNote: "Lighter is right — 5 to 10 lbs suits most beginners."
      },
      {
        slug: "db-curl",
        name: "Dumbbell Curl",
        tagline: "The classic biceps builder.",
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
          "Stand tall with a dumbbell in each hand, palms facing forward.",
          "Curl both dumbbells up toward your shoulders, elbows pinned to your sides.",
          "Squeeze at the top for a second.",
          "Lower slowly all the way down and repeat."
        ],
        mistakes: [
          "Keep your elbows still — only your forearms move.",
          "Lower all the way down each rep.",
          "Stand steady — no leaning back to swing the weight."
        ],
        setupNote: "Choose a weight you can curl 12 times without swinging."
      },
      {
        slug: "db-tricep-extension",
        name: "Overhead Tricep Extension",
        tagline: "Works the back of your arms.",
        muscles: [
          {
            muscle: "triceps",
            role: "primary"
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
          "Hold one dumbbell with both hands cupped under the top end.",
          "Press it straight overhead until your arms are fully extended.",
          "Bend your elbows to lower it slowly behind your head.",
          "Straighten your arms back up, elbows staying close to your head."
        ],
        mistakes: [
          "Keep your elbows pointing forward, not flaring wide.",
          "Keep your upper arms still — only forearms move.",
          "Keep ribs down — don't arch your lower back."
        ],
        setupNote: "One dumbbell, both hands — start around 10 to 15 lbs."
      },
      {
        slug: "db-rdl",
        name: "Dumbbell Romanian Deadlift",
        tagline: "Teaches the hip hinge and builds your hamstrings.",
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
          "Stand holding a dumbbell in each hand in front of your thighs.",
          "Push your hips back, sliding the dumbbells down your legs.",
          "Stop when you feel a stretch in your hamstrings, around mid-shin.",
          "Drive your hips forward to stand tall again."
        ],
        mistakes: [
          "Bend at the hips, not the waist — back stays flat.",
          "Keep the dumbbells brushing your legs the whole way.",
          "Keep knees softly bent, not locked or squatting.",
          "Go only as low as a flat back allows."
        ],
        setupNote: "Start moderate — form matters more than load on this one."
      },
      {
        slug: "db-lunge",
        name: "Dumbbell Lunge",
        tagline: "Trains legs and balance one step at a time.",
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
          "Hold a dumbbell in each hand at your sides.",
          "Step forward about two feet with one leg.",
          "Lower until both knees are bent about 90 degrees.",
          "Push off your front foot to step back, then switch legs."
        ],
        mistakes: [
          "Keep your front knee over your ankle, not past your toes.",
          "Stay upright — chest tall, eyes forward.",
          "Take a longer step if your front heel lifts.",
          "Lower straight down instead of leaning forward."
        ],
        setupNote: "Try it with no weight first, then add light dumbbells."
      }
    ]
  },
  {
    slug: "barbell",
    name: "Barbell & Rack",
    category: "free-weight",
    tagline: "6 exercises — tap what you're doing.",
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
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "hamstrings",
        role: "primary"
      }
    ],
    steps: [
      "Pick an exercise above to see its guide."
    ],
    mistakes: [
      "Pick an exercise above to see its form cues."
    ],
    setupNote: "Choose an exercise to get started.",
    exercises: [
      {
        slug: "bb-squat",
        name: "Barbell Back Squat",
        tagline: "Builds your whole lower body with one movement.",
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
          "Set the bar at shoulder height and load light plates or none.",
          "Step under the bar, rest it on your upper back, stand up.",
          "Step back, set feet shoulder-width, toes slightly out.",
          "Sit down until thighs are near parallel, then drive back up."
        ],
        mistakes: [
          "Keep your heels flat on the floor the whole time.",
          "Push your knees out in line with your toes.",
          "Keep your chest up so the bar stays over mid-foot.",
          "Start with just the bar until the movement feels smooth."
        ],
        setupNote: "Set the rack safety bars just below your lowest squat depth."
      },
      {
        slug: "bb-bench-press",
        name: "Barbell Bench Press",
        tagline: "The classic push for a stronger chest.",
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
          "Lie back with your eyes under the bar, feet flat.",
          "Grip slightly wider than shoulders and lift the bar off.",
          "Lower the bar slowly to the middle of your chest.",
          "Press it back up until your arms are straight."
        ],
        mistakes: [
          "Keep your feet planted, not lifted onto the bench.",
          "Touch your chest lightly instead of bouncing the bar.",
          "Keep your wrists stacked straight above your elbows.",
          "Ask someone to spot you before trying a heavier weight."
        ],
        setupNote: "Start with the empty bar; it already weighs 45 pounds.",
        videoUrl: "/video/exercises/barbell-bench-press.mp4",
        posterUrl: "/video/exercises/barbell-bench-press-poster.webp"
      },
      {
        slug: "bb-deadlift",
        name: "Deadlift",
        tagline: "Teaches you to lift heavy things safely.",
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
          "Load light plates and stand with mid-foot under the bar.",
          "Hinge down and grip the bar just outside your legs.",
          "Flatten your back, lift your chest, keep arms straight.",
          "Stand up by pushing the floor away, then lower with control."
        ],
        mistakes: [
          "Keep the bar close, brushing lightly along your legs.",
          "Lift your chest to flatten your back before pulling.",
          "Stand up smoothly instead of yanking the bar.",
          "Lower the bar with control instead of dropping it."
        ],
        setupNote: "Use full-size plates or raise the bar to mid-shin height."
      },
      {
        slug: "bb-overhead-press",
        name: "Overhead Press",
        tagline: "Builds strong shoulders you can feel everywhere.",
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
            muscle: "upper-back",
            role: "secondary"
          },
          {
            muscle: "abs",
            role: "secondary"
          }
        ],
        steps: [
          "Set the bar at shoulder height in the rack.",
          "Grip just outside your shoulders, rest bar on front of shoulders.",
          "Step back, brace your abs, and squeeze your glutes.",
          "Press the bar straight up past your face until arms lock."
        ],
        mistakes: [
          "Squeeze your glutes so your lower back stays tall.",
          "Move your head back slightly so the bar travels straight up.",
          "Finish with the bar over your ears, not out front.",
          "Keep your wrists straight, knuckles toward the ceiling."
        ],
        setupNote: "The empty bar is plenty; overhead strength builds slowly."
      },
      {
        slug: "bb-row",
        name: "Barbell Row",
        tagline: "Builds a strong back to balance your pushing.",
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
          "Load a light bar and stand with feet under it.",
          "Hinge forward until your torso is near 45 degrees, back flat.",
          "Grip the bar and pull it to your lower ribs.",
          "Lower slowly until your arms are straight, then repeat."
        ],
        mistakes: [
          "Keep your back flat like a table the whole set.",
          "Pull with your elbows, not by shrugging your shoulders.",
          "Stay bent over instead of standing taller each rep.",
          "Use a weight you can pull without jerking."
        ],
        setupNote: "Go lighter than you think; form breaks fast on rows."
      },
      {
        slug: "bb-hip-thrust",
        name: "Hip Thrust",
        tagline: "The most direct way to build stronger glutes.",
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
          "Sit on the floor with your upper back against a bench.",
          "Roll the bar over your hips; use a pad if available.",
          "Plant feet flat with knees bent about 90 degrees.",
          "Drive hips up until your body is flat, squeeze, lower slowly."
        ],
        mistakes: [
          "Tuck your chin and look forward, not at the ceiling.",
          "Finish flat like a tabletop instead of arching your back.",
          "Push through your heels, not your toes.",
          "Pause a second at the top before lowering."
        ],
        setupNote: "Grab a bar pad first; the bare bar digs in."
      }
    ]
  },
  {
    slug: "bodyweight",
    name: "Mat & Bodyweight Area",
    category: "bodyweight",
    tagline: "8 exercises — tap what you're doing.",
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
        muscle: "chest",
        role: "primary"
      },
      {
        muscle: "triceps",
        role: "primary"
      }
    ],
    steps: [
      "Pick an exercise above to see its guide."
    ],
    mistakes: [
      "Pick an exercise above to see its form cues."
    ],
    setupNote: "Choose an exercise to get started.",
    exercises: [
      {
        slug: "push-up",
        name: "Push-Up",
        tagline: "Builds your chest and arms using just your body.",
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
          },
          {
            muscle: "abs",
            role: "secondary"
          }
        ],
        steps: [
          "Place hands on the mat slightly wider than your shoulders.",
          "Step feet back so your body forms one straight line.",
          "Lower your chest toward the mat, elbows at roughly 45 degrees.",
          "Push back up until your arms are straight."
        ],
        mistakes: [
          "Keep your hips in line — no sagging or piking up.",
          "Tuck elbows to about 45 degrees, not flared straight out.",
          "Lower all the way down; half reps build half the strength.",
          "Drop to your knees if full reps feel too hard."
        ],
        setupNote: "Too hard? Start from your knees — it still counts."
      },
      {
        slug: "plank",
        name: "Plank",
        tagline: "Teaches your core to hold you steady.",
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
          "Set forearms on the mat, elbows under your shoulders.",
          "Step feet back until your body is one straight line.",
          "Squeeze your stomach and glutes; breathe normally.",
          "Hold 20 to 30 seconds, rest, repeat two or three times."
        ],
        mistakes: [
          "Keep hips level with your shoulders, not sagging toward the mat.",
          "Look down at the mat to keep your neck relaxed.",
          "Keep breathing — don't hold your breath."
        ],
        setupNote: "Pick a hold time you can finish with good form."
      },
      {
        slug: "crunch",
        name: "Crunch",
        tagline: "A small, controlled curl that works your abs.",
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
          "Lie on your back, knees bent, feet flat on the mat.",
          "Rest fingertips lightly behind your ears.",
          "Curl your shoulders a few inches off the mat, exhaling up.",
          "Lower slowly back down and repeat."
        ],
        mistakes: [
          "Lift with your abs, not by pulling on your neck.",
          "Keep it small — shoulder blades up, lower back stays down.",
          "Go slow; momentum does the work your abs should."
        ],
        setupNote: "Small range is the point — this isn't a full sit-up."
      },
      {
        slug: "glute-bridge",
        name: "Glute Bridge",
        tagline: "Wakes up your glutes without any weight.",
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
            muscle: "lower-back",
            role: "secondary"
          }
        ],
        steps: [
          "Lie on your back, knees bent, feet flat near your hips.",
          "Press through your heels and lift your hips up.",
          "Squeeze your glutes hard at the top for one second.",
          "Lower slowly and repeat."
        ],
        mistakes: [
          "Stop when hips line up with knees — don't overarch your back.",
          "Push through your heels, not your toes.",
          "Pause and squeeze at the top instead of rushing reps."
        ],
        setupNote: "Heels close enough that your fingertips can brush them."
      },
      {
        slug: "superman",
        name: "Superman",
        tagline: "Strengthens your lower back gently, face down.",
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
          "Lie face down, arms stretched out in front of you.",
          "Lift arms, chest, and legs a few inches off the mat.",
          "Hold for two seconds, then lower slowly.",
          "Repeat for 8 to 12 smooth reps."
        ],
        mistakes: [
          "Lift just a few inches — height isn't the goal.",
          "Keep your eyes on the mat to protect your neck.",
          "Move slow and smooth, no swinging."
        ],
        setupNote: "A low, controlled lift beats a high one every time."
      },
      {
        slug: "mountain-climber",
        name: "Mountain Climbers",
        tagline: "Cardio and core in one fast plank move.",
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
            muscle: "front-delts",
            role: "secondary"
          },
          {
            muscle: "quads",
            role: "secondary"
          },
          {
            muscle: "calves",
            role: "secondary"
          }
        ],
        steps: [
          "Start in a push-up position, hands under your shoulders.",
          "Drive one knee toward your chest, then switch legs.",
          "Keep hips level and steady as you alternate.",
          "Go 20 to 30 seconds, rest, and repeat."
        ],
        mistakes: [
          "Keep hips level with your shoulders, not bouncing up.",
          "Start slow — speed comes after the form does.",
          "Keep shoulders stacked over your hands the whole time."
        ],
        setupNote: "Start at half speed; earn the fast version."
      },
      {
        slug: "side-plank",
        name: "Side Plank",
        tagline: "Builds the muscles along your waist.",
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
          "Lie on your side, elbow directly under your shoulder.",
          "Stack your feet and lift your hips off the mat.",
          "Hold your body in one straight line, breathing normally.",
          "Hold 15 to 20 seconds, then switch sides."
        ],
        mistakes: [
          "Keep hips lifted — don't let them dip toward the mat.",
          "Stack your shoulder directly over your elbow.",
          "Drop your bottom knee to the mat if it's too hard."
        ],
        setupNote: "The knees-down version is the right start for most people."
      },
      {
        slug: "bird-dog",
        name: "Bird Dog",
        tagline: "Trains balance and a steady core on all fours.",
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
          "Start on hands and knees, back flat like a table.",
          "Reach one arm forward and the opposite leg back.",
          "Pause for two seconds without tipping or twisting.",
          "Return slowly and switch sides."
        ],
        mistakes: [
          "Keep hips square — imagine balancing a cup on your back.",
          "Move slowly; this is balance, not speed.",
          "Reach long instead of lifting high."
        ],
        setupNote: "Slow and level beats high and wobbly."
      }
    ]
  },
];

export const getEquipment = (slug: string | undefined): Equipment | undefined =>
  EQUIPMENT.find((e) => e.slug === slug);

/** Every movement RYZN has, flattened for the /exercises library:
    single-machine guides count as one exercise; stations contribute each
    of theirs. */
export interface LibraryExercise extends Exercise {
  equipmentSlug: string;
  equipmentName: string;
}

export const ALL_EXERCISES: LibraryExercise[] = EQUIPMENT.flatMap((eq) =>
  eq.exercises?.length
    ? eq.exercises.map((x) => ({ ...x, equipmentSlug: eq.slug, equipmentName: eq.name }))
    : [
        {
          slug: eq.slug,
          name: eq.name,
          tagline: eq.tagline,
          muscles: eq.muscles,
          steps: eq.steps,
          mistakes: eq.mistakes,
          setupNote: eq.setupNote,
          videoUrl: eq.videoUrl,
          posterUrl: eq.posterUrl,
          equipmentSlug: eq.slug,
          equipmentName: eq.name,
        },
      ],
).sort((a, b) => a.name.localeCompare(b.name));

export const MUSCLE_LABELS: Record<string, string> = {
  chest: "Chest",
  "front-delts": "Front Delts",
  "side-delts": "Side Delts",
  "rear-delts": "Rear Delts",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  lats: "Lats",
  "upper-back": "Upper Back",
  traps: "Traps",
  "lower-back": "Lower Back",
  abs: "Abs",
  obliques: "Obliques",
  quads: "Quads",
  hamstrings: "Hamstrings",
  glutes: "Glutes",
  adductors: "Inner Thighs",
  abductors: "Outer Glutes",
  calves: "Calves",
  "hip-flexors": "Hip Flexors",
};

export const CATEGORY_LABELS: Record<Equipment["category"], string> = {
  machine: "Machine",
  cable: "Cable",
  "free-weight": "Free Weight",
  bodyweight: "Bodyweight",
};

/** "curl-fitness" -> "Curl Fitness" for the ?g= co-brand line. */
export const prettyGymName = (gymSlug: string): string =>
  gymSlug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
