// The publishable key is made to be public. What it can read is decided by the
// database's own rules. One plain request, so visitors do not download a whole
// database library to read a few lines of text.
const URL_ = 'https://lollolmpbrlmxjkokjkp.supabase.co/rest/v1/ratings';
const KEY = 'sb_publishable_bneD2hPf9w9NhQFIkwNdaQ_lPexoml-';

/** A rating from the app that was picked to be shown here. */
export interface FeaturedRating {
  id: string;
  stars: number;
  review_text: string | null;
  created_at: string;
}

export async function featuredRatings(): Promise<FeaturedRating[]> {
  const q = 'select=id,stars,review_text,created_at&is_featured=eq.true&order=created_at.desc&limit=100';
  const r = await fetch(`${URL_}?${q}`, { headers: { apikey: KEY } });
  if (!r.ok) throw new Error(`Reviews: ${r.status}`);
  return r.json();
}
