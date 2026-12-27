import AppStoreBadge from '@/components/AppStoreBadge';
import Footer from './Footer';
import Man from './Man';
import Say from './Say';

/** The last screen: his back, close by, and the footer at its foot. */
const FinalCTA = () => (
  <section className="panel panel-last">
    <Man
      film="back"
      alt="The 3D man from behind, his back muscles glowing blue"
      width={1440}
      height={864}
      className="back-man"
    />
    <div className="panel-in relative text-center">
      <h2
        className="font-bold tracking-[-0.04em]"
        style={{ fontSize: 'clamp(3rem, 8.5vw, 7.5rem)', lineHeight: 0.98 }}
      >
        <Say lines={['Log your', 'next workout.']} />
      </h2>
      <div className="show mt-9 flex justify-center">
        <AppStoreBadge />
      </div>
    </div>
    <Footer />
  </section>
);

export default FinalCTA;
