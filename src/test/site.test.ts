import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { APP_EXERCISES, EXERCISE_REDIRECTS, LIMB_TOGGLES, getAppExercise } from '@/data/appExercises';
import { EQUIPMENT } from '@/data/equipment';
import { HOME_EXERCISES } from '@/data/homeExercises';
import { EXAMPLES, heartRateCalories, ryznCalories } from '@/lib/calories';
import { respondLocally } from '@/lib/localAgent';
import { EXERCISE_COUNT } from '@/lib/site';

const gallery = JSON.parse(readFileSync('public/scan/gallery-data.json', 'utf8'));
const galleryRows: { id?: string; appId?: string; slug: string }[] = Array.isArray(gallery)
  ? gallery
  : Object.values(gallery).flat() as never;

describe('exercises', () => {
  it('has every exercise the site promises, each once', () => {
    expect(APP_EXERCISES).toHaveLength(EXERCISE_COUNT);
    expect(new Set(APP_EXERCISES.map((e) => e.appId)).size).toBe(EXERCISE_COUNT);
    expect(new Set(APP_EXERCISES.map((e) => e.slug)).size).toBe(EXERCISE_COUNT);
  });

  it('opens by app id and by name', () => {
    for (const e of APP_EXERCISES) {
      expect(getAppExercise(e.appId)).toBe(e);
      expect(getAppExercise(e.slug)).toBeTruthy();
    }
  });

  it('has a clip, a still and a small still for each, and nothing left over', () => {
    const files = new Set(readdirSync('public/clips'));
    for (const { slug } of APP_EXERCISES)
      for (const f of [`${slug}.mp4`, `${slug}.webp`, `${slug}-s.webp`]) {
        expect(files.delete(f), f).toBe(true);
      }
    expect([...files]).toEqual([]);
  });

  it('has a full guide for each', () => {
    for (const e of APP_EXERCISES) {
      expect(e.steps.length, e.appId).toBeGreaterThan(1);
      expect(e.mistakes.length, e.appId).toBeGreaterThan(0);
      expect(e.muscles.length, e.appId).toBeGreaterThan(0);
      expect(e.setupNote, e.appId).toBeTruthy();
    }
  });

  it('points one-limb switches and retired ids at real exercises', () => {
    for (const [id, t] of Object.entries(LIMB_TOGGLES)) {
      expect(getAppExercise(id), id).toBeTruthy();
      expect(getAppExercise(t.singleId), t.singleId).toBeTruthy();
    }
    for (const to of Object.values(EXERCISE_REDIRECTS)) expect(getAppExercise(to), to).toBeTruthy();
  });

  it('gives the tag gallery the same exercises', () => {
    expect(new Set(galleryRows.map((r) => r.slug))).toEqual(new Set(APP_EXERCISES.map((e) => e.slug)));
  });

  it('keeps the home page copy in step with the library', () => {
    for (const h of HOME_EXERCISES) {
      const e = getAppExercise(h.slug)!;
      expect(e, h.slug).toBeTruthy();
      expect(h.name).toBe(e.name);
      expect(h.muscles).toEqual(e.muscles);
    }
  });

  it('gives every machine tag at least one exercise', () => {
    for (const m of EQUIPMENT) {
      const list = m.uses
        ? APP_EXERCISES.filter((e) => e.equipment === m.uses)
        : (m.exercises ?? []).map((s) => getAppExercise(s));
      expect(list.length, m.slug).toBeGreaterThan(0);
      for (const e of list) expect(e, m.slug).toBeTruthy();
    }
  });
});

describe('calorie examples', () => {
  it('match the app', () => {
    expect(EXAMPLES.map((w) => ryznCalories(w).total)).toEqual([504, 162, 243]);
    expect(EXAMPLES.map(heartRateCalories)).toEqual([715, 371, 531]);
  });
});

describe('help chat', () => {
  it.each([
    ['How much does it cost?', '$10'],
    ['How do I cancel?', 'Subscriptions'],
    ['Does it work with Apple Watch?', 'Apple Watch'],
    ['What are RYZN Tags?', 'stickers'],
    ['How does food logging work?', 'barcode'],
    ['What does RYZN do?', 'iPhone app'],
    ['is there a student discount', '$7.50'],
    ['is there an android version', 'no Android'],
    ['qwerty', 'do not have an answer'],
  ])('%s', (q, part) => expect(respondLocally(q).text).toContain(part));
});

it('uses no em dashes in what visitors read', () => {
  const read = ['index.html', 'public/scan/index.html', 'public/fuel/index.html'];
  for (const f of read) {
    const html = readFileSync(f, 'utf8')
      .replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    expect(html.includes('—'), f).toBe(false);
  }
  for (const e of APP_EXERCISES)
    expect([e.name, e.setupNote, ...e.steps, ...e.mistakes].join(' ')).not.toMatch(/—/);
  expect(existsSync('public/og.jpg')).toBe(true);
});
