import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import AppStoreBadge from '@/components/AppStoreBadge';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { APP_STORE_URL } from '@/lib/site';
import { featuredRatings, type FeaturedRating } from '@/lib/reviews';
import { usePageTitle } from '@/lib/usePageTitle';

/** Ratings people left in the app and that were picked to be shown. Nothing is
 *  ever filled in: with none picked, the page says so. */
const Reviews = () => {
  usePageTitle('Reviews');
  const [rows, setRows] = useState<FeaturedRating[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    featuredRatings()
      .then((all) => live && setRows(all.filter((r) => r.review_text?.trim())))
      .catch(() => {
        if (!live) return;
        setFailed(true);
        setRows([]);
      });
    return () => {
      live = false;
    };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto min-h-[80vh] max-w-3xl px-6 pb-16 pt-28">
        <h1 className="h-section">Reviews</h1>
        <div aria-live="polite">
          {rows === null ? (
            <p className="lede mt-4">Loading reviews.</p>
          ) : rows.length > 0 ? (
            <ul className="rows mt-8">
              {rows.map((r) => (
                <li key={r.id} className="py-7">
                  <p role="img" className="flex gap-1 text-primary" aria-label={`${r.stars} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        size={18}
                        aria-hidden
                        fill={i < r.stars ? 'currentColor' : 'none'}
                      />
                    ))}
                  </p>
                  <p className="mt-3 text-lg leading-relaxed">{r.review_text}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lede mt-4">
              {failed
                ? 'The reviews could not be loaded. You can read them on the App Store.'
                : 'There are no reviews here yet. Reviews people leave on the App Store are shown there.'}
            </p>
          )}
        </div>
        {rows !== null && (
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            {rows.length > 0 ? (
              <AppStoreBadge />
            ) : (
              <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="btn btn-blue">
                See RYZN on the App Store
              </a>
            )}
            <Link to="/feedback" className="text-link">
              Tell us what you think
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Reviews;
