import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { EQUIPMENT } from '@/data/equipment';
import { usePageTitle } from '@/lib/usePageTitle';

const EquipmentIndex = () => {
  usePageTitle('Machines');
  const [search] = useSearchParams();
  const gym = search.get('g');
  const query = gym ? `?g=${encodeURIComponent(gym)}` : '';
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-3xl px-6 pb-16 pt-28">
        <h1 className="h-section">Machines</h1>
        <p className="lede mt-3">Pick the one in front of you to see what you can do on it.</p>
        <ul className="rows mt-8">
          {EQUIPMENT.map((e) => (
            <li key={e.slug}>
              <Link
                to={`/equipment/${e.slug}${query}`}
                className="flex min-h-[60px] items-center justify-between gap-4 text-lg transition-colors hover:text-primary"
              >
                {e.name}
                <ChevronRight size={18} aria-hidden className="text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
};

export default EquipmentIndex;
