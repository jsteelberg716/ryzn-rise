# The day the new RYZN is in the App Store

The site describes version 1.7, because that is what people can download.
Things only the next version has are already built but hidden.

**To turn them on:** in `src/lib/release.ts` change `NEW_APP_OUT` from `false`
to `true`, then publish.

It turns on one thing:

The question "Can it plan my week?" (Build my week).

The turning 3D man no longer waits for the switch: since December 27 he is on
the home page, and the flat muscle drawing is gone from the whole site.

**Change by hand once nobody uses 1.7 any more:** `src/pages/Privacy.tsx`
describes both versions. Take out the part about teams and coaches, and what it
says about 1.7 under "Artificial intelligence", but only after the old team data
is really gone from the server.
