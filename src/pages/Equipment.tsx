import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { getEquipment, prettyGymName } from '@/data/equipment';
import { APP_EXERCISES, APP_GROUPS, getAppExercise, type AppExercise } from '@/data/appExercises';
import { usePageTitle } from '@/lib/usePageTitle';

/** What a machine's tag opens: pick the exercise you are about to do. Machines
 *  made for one exercise skip this and open its guide. */
const Equipment = () => {
  const { slug } = useParams();
  const [search] = useSearchParams();
  const gym = search.get('g');
  const item = getEquipment(slug);
  usePageTitle(item ? item.name : 'Tag not set up');

  const list: AppExercise[] = item?.uses
    ? APP_EXERCISES.filter((e) => e.equipment === item.uses)
    : (item?.exercises ?? []).map((s) => getAppExercise(s)).filter((e): e is AppExercise => !!e);
  const query = gym ? `?g=${encodeURIComponent(gym)}` : '';

  if (list.length === 1) return <Navigate to={`/exercise/${list[0].appId}${query}`} replace />;

  if (!item) {
    return (
      <>
        <Navbar />
        <main id="main" className="mx-auto flex min-h-[90vh] max-w-[1200px] flex-col items-start justify-center px-6">
          <h1 className="h-section">This tag is not set up yet.</h1>
          <p className="lede mt-4">You can still look up any exercise.</p>
          <Link to="/exercises" className="btn btn-blue mt-8">
            Browse all exercises
          </Link>
        </main>
      </>
    );
  }

  const groups = APP_GROUPS.map((g) => ({ g, rows: list.filter((e) => e.group === g) })).filter(
    (x) => x.rows.length > 0,
  );

  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-3xl px-6 pb-16 pt-28">
        <h1 className="h-section">{item.name}</h1>
        <p className="lede mt-3">
          {gym ? `At ${prettyGymName(gym)}. ` : ''}Pick an exercise to see how it is done.
        </p>
        {groups.map(({ g, rows }) => (
          <section key={g} className="mt-10">
            <h2 className="text-2xl font-semibold">{g}</h2>
            <ul className="rows mt-2">
              {rows.map((e) => (
                <li key={e.slug}>
                  <Link
                    to={`/exercise/${e.appId}${query}`}
                    className="flex items-center gap-5 py-2 text-[1.0625rem] transition-colors hover:text-primary"
                  >
                    <img
                      src={`/clips/${e.slug}-s.webp`}
                      alt=""
                      width={128}
                      height={72}
                      loading="lazy"
                      className="h-[64px] w-[114px] shrink-0 object-contain"
                    />
                    <span className="flex-1">{e.name}</span>
                    <ChevronRight size={18} aria-hidden className="shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
};

export default Equipment;
