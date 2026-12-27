import { EXERCISE_COUNT, MIN_IOS, PRICES, SUPPORT_EMAIL } from '@/lib/site';

/* The help chat's answers. They ship with the page: nothing typed in the chat
   leaves the browser. A message scores one point for each keyword it contains
   as a whole word; the highest score wins and ties go to the earlier entry.
   Only say what is true of the version in the App Store. */

export interface LocalAgentReply {
  text: string;
  /** A section of the home page or a page of the site. */
  navigate: string | null;
}

interface Entry {
  keywords: string[];
  reply: string;
  navigate?: string;
}

const ENTRIES: Entry[] = [
  {
    keywords: ['cancel', 'refund', 'refunds', 'unsubscribe', 'stop paying', 'money back'],
    reply:
      'On your iPhone open Settings, tap your name, then Subscriptions, then RYZN. You keep access until the end of the time you paid for. Apple handles refunds, at reportaproblem.apple.com.',
  },
  {
    keywords: ['student', 'students', 'arizona', 'wildcat', 'wildcats', 'university', 'discount'],
    reply: `University of Arizona students pay $${PRICES.studentMonth} a month or $${PRICES.studentYear} a year. Sign up with your arizona.edu email and the app shows that price.`,
    navigate: 'pricing',
  },
  {
    keywords: ['price', 'prices', 'cost', 'costs', 'pricing', 'how much', 'subscription', 'free', 'trial', 'pay', 'paid', 'monthly', 'yearly', 'pro'],
    reply: `$${PRICES.month} a month or $${PRICES.year} a year, after ${PRICES.trialDays} free days. Everything is included. Cancel during the free days and you pay nothing.`,
    navigate: 'pricing',
  },
  {
    keywords: ['watch', 'apple watch', 'heart rate', 'apple health', 'healthkit', 'sleep'],
    reply:
      'Yes, RYZN works with Apple Watch and Apple Health. On the watch you see your heart rate, mark sets done and follow the rest timer. You can also use RYZN without a watch.',
  },
  {
    keywords: ['android', 'ipad', 'iphone', 'ios', 'requirements', 'phone', 'samsung', 'pixel', 'download', 'app store', 'install'],
    reply: `RYZN is for iPhone, with ${MIN_IOS} or later. There is no Android version. You can get it on the App Store with the button on this page.`,
  },
  {
    keywords: ['tag', 'tags', 'nfc', 'scan', 'sticker', 'stickers', 'machine', 'machines'],
    reply:
      'RYZN Tags are small stickers a gym puts on its machines. Hold your phone to one and that exercise opens with your last weights in place. Without the app, you get a free page that shows how to use the machine.',
    navigate: 'ryzn-tag',
  },
  {
    keywords: ['exercise', 'exercises', 'library', 'bench', 'bench press', 'squat', 'deadlift', 'curl', 'form', 'how to do', 'clips', 'technique'],
    reply: `There are ${EXERCISE_COUNT} exercises. Each has a moving clip, the steps, form tips and the muscles it works. You can look at all of them here, free.`,
    navigate: 'exercises',
  },
  {
    keywords: ['coach', 'coaches', 'coaching', 'team', 'teams', 'leaderboard', 'trainer', 'trainers', 'clients', 'roster'],
    reply:
      'RYZN is for training on your own. We no longer offer teams, a leaderboard or a coach.',
  },
  {
    keywords: ['plan', 'plans', 'program', 'programs', 'routine', 'routines', 'split', 'splits', 'week', 'beginner', 'beginners'],
    reply:
      'You can start from Push Pull Legs, Upper Lower, Arnold Split, Bro Split or Full Body, change any of them, or build your own week.',
    navigate: 'features',
  },
  {
    keywords: ['food', 'meal', 'meals', 'photo', 'barcode', 'voice', 'macros', 'protein', 'eat', 'eating', 'diet', 'recipe', 'recipes', 'nutrition', 'log food'],
    reply:
      'Take a photo of your meal, say what you ate, or scan a barcode. RYZN fills in the calories, protein, carbs and fat. They are estimates and you can change every number.',
  },
  {
    keywords: ['calorie', 'calories', 'burn', 'burned', 'accurate', 'accuracy', 'engine', 'lab', 'science'],
    reply:
      'For lifting, RYZN starts with the weight you moved, then looks at your heart rate and the time between sets. It is an estimate and has not been tested in a lab. The full explanation is on its own page.',
    navigate: 'validation',
  },
  {
    keywords: ['muscle', 'muscles', 'muscle map', 'recovery'],
    reply:
      'After a workout the app shows the muscles you trained on a drawing of the body, front and back. You can also see them for a whole week.',
    navigate: 'features',
  },
  {
    keywords: ['privacy', 'data', 'private', 'sell', 'delete', 'account', 'secure', 'security', 'ai', 'openai'],
    reply:
      'We do not sell your data and there is no advertising in the app. You can delete your account and its data in Settings. The privacy page says what is collected and who receives it.',
    navigate: 'privacy',
  },
  {
    keywords: ['import', 'export', 'transfer', 'strong', 'hevy', 'csv', 'pdf'],
    reply: 'You cannot bring in workouts from another app yet. You can save your training as a PDF.',
  },
  {
    keywords: ['offline', 'internet', 'signal', 'wifi'],
    reply:
      'You can log a workout without a connection. It is saved to your account when you are back online. Meal photos and voice logs need the internet.',
  },
  {
    keywords: ['myfitnesspal', 'different', 'better', 'compare', 'versus', 'vs', 'other apps', 'why ryzn'],
    reply:
      'RYZN keeps lifting and food in one app, remembers your weights, and counts calories from the weight you moved.',
    navigate: 'features',
  },
  {
    keywords: ['contact', 'support', 'help', 'email', 'bug', 'broken', 'problem', 'human', 'who made', 'jack', 'founder'],
    reply: `Write to ${SUPPORT_EMAIL}. RYZN is made by Jack Steelberg, and Jack reads the mail.`,
  },
  {
    keywords: ['review', 'reviews', 'rating', 'ratings', 'feedback'],
    reply: 'Tell us what you think on the feedback page. It takes about two minutes.',
    navigate: 'feedback',
  },
  {
    keywords: ['what is', 'what does', 'about', 'ryzn', 'rise', 'explain', 'overview', 'features'],
    reply:
      'RYZN is an iPhone app for lifting and food. It remembers your weights, shows the muscles you trained, and logs meals from a photo, your voice or a barcode.',
    navigate: 'features',
  },
  {
    keywords: ['thanks', 'thank you', 'thx', 'cool', 'great'],
    reply: 'You are welcome.',
  },
  {
    keywords: ['hello', 'hi', 'hey', 'yo'],
    reply: 'Hi. Ask me about prices, Apple Watch, food logging, tags or exercises.',
  },
];

const FALLBACK: LocalAgentReply = {
  text: `I do not have an answer for that. Write to ${SUPPORT_EMAIL} and a person will answer.`,
  navigate: null,
};

export function respondLocally(message: string): LocalAgentReply {
  const text = ` ${message
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
  let best: Entry | null = null;
  let bestScore = 0;
  for (const e of ENTRIES) {
    const score = e.keywords.filter((k) => text.includes(` ${k} `)).length;
    if (score > bestScore) {
      best = e;
      bestScore = score;
    }
  }
  return best ? { text: best.reply, navigate: best.navigate ?? null } : FALLBACK;
}
