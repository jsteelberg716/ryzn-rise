import { Link } from 'react-router-dom';
import Navbar from '@/components/landing/Navbar';
import { usePageTitle } from '@/lib/usePageTitle';

const NotFound = () => {
  usePageTitle('Page not found');
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto flex min-h-[90vh] max-w-[1200px] flex-col justify-center px-6">
        <h1 className="h-section">This page does not exist.</h1>
        <p className="lede mt-4">It may have moved, or the link has a typo.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-blue">
            Go to the home page
          </Link>
          <Link to="/exercises" className="btn btn-grey">
            Browse exercises
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
