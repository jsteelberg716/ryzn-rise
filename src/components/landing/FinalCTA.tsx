import AppStoreBadge from '@/components/AppStoreBadge';
import Footer from './Footer';

/** The last screen, with the footer at its foot. */
const FinalCTA = () => (
  <section className="panel panel-last">
    <div className="panel-in text-center">
      <h2
        className="show font-bold tracking-[-0.035em]"
        style={{ fontSize: 'clamp(2.75rem, 7vw, 5.75rem)', lineHeight: 1 }}
      >
        Log your next workout.
      </h2>
      <div className="show mt-9 flex justify-center">
        <AppStoreBadge />
      </div>
    </div>
    <Footer />
  </section>
);

export default FinalCTA;
