import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '@/components/landing/Navbar';
import { usePageTitle } from '@/lib/usePageTitle';

/** Where a tapped tag lands when nobody has set it up. */
const TagSetup = () => {
  usePageTitle('Tag not set up');
  const [search] = useSearchParams();
  const code = search.get('code');
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto flex min-h-[90vh] max-w-[1200px] flex-col items-start justify-center px-6">
        <h1 className="h-section">This tag is not set up yet.</h1>
        <p className="lede mt-4">You can still look up any exercise.</p>
        <Link to="/exercises" className="btn btn-blue mt-8">
          Browse all exercises
        </Link>
        {code && (
          <p className="mt-10 text-[0.9375rem] text-muted-foreground">
            Work here?{' '}
            <Link to={`/tag-admin?code=${encodeURIComponent(code)}`} className="text-link">
              Set up tag {code}
            </Link>
          </p>
        )}
      </main>
    </>
  );
};

export default TagSetup;
