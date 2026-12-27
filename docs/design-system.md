# How the site looks

It looks like the app. The values live in `src/index.css`.

- One dark grey page, `#1C1C1E`. Never black, no gradients.
- One blue, `#2C79C7`, for buttons and shapes. Words and thin lines use the
  lighter version of it (`text-primary`) so they can be read.
- Protein, carbs and fat keep the colors they have in the app.
- No cards. Text sits on the page; lists have a thin line between rows (`.rows`).
- Space Grotesk for headings, Inter for the rest. Both are in `public/fonts`.
- Short, plain sentences. No em dashes. No number, quote or review that is not
  true, and no feature that is not in the App Store (see NEW-APP-SWITCH.md).
- Little movement, and none for people who ask their device for less.

Exercise clips are in `public/clips`: `name.mp4`, `name.webp` and a small
`name-s.webp`. They are the app's own clips on the page color.

## The home page

One screen per section (`.panel`), one scroll per section (`src/lib/useSections.ts`; phones use the browser's own snapping). A headline and at most one short line each. What should rise in when a section arrives gets `.show`. No flat muscle drawing anywhere: the 3D man and the clips show the muscles.

Phones on the page are the real 3D iPhone (`src/components/landing/phone`): `PhoneStage` draws it and lays normal HTML on its display, a section only writes a script of what happens when. The model is `public/phone/iphone.glb`, by polyman (CC BY 4.0), so its credit in the footer must stay. RYZN Tags are black discs, a quarter wide, with the white and blue logo.

The hero is a poster: the 3D man in the middle, the line on both sides of him. On the last screen he turns his back. He and the five lifts are drawn live in 3D (`src/components/landing/man/figure.ts`) with the app's own body, movements and light; there is no film. His files are in `public/man/`: `body.bin`, one `.bin` for each lift, and a `.webp` still that shows until he is ready and when someone wants less motion. One blue light (`.aura`) sits behind the page and glides to what each section shows; it is the only glow. Headlines go through `<Say>`, numbers that change through `useCount`.
