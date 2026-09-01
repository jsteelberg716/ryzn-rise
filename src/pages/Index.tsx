import { useEffect } from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import StatsBar from '@/components/landing/StatsBar';
import CalorieEngine from '@/components/landing/CalorieEngine';
import MuscleMapSection from '@/components/landing/MuscleMapSection';
import CalorieLoggingSection from '@/components/landing/CalorieLoggingSection';
import RyznTagSection from '@/components/landing/RyznTagSection';
import ShareCards from '@/components/landing/ShareCards';
import WildcatsBanner from '@/components/landing/WildcatsBanner';
import { useIsWildcats } from '@/hooks/useIsWildcats';

import Pricing from '@/components/landing/Pricing';
import FAQ from '@/components/landing/FAQ';
import FinalCTA from '@/components/landing/FinalCTA';
import Footer from '@/components/landing/Footer';

const Index = () => {
  const isWildcats = useIsWildcats();

  /* Deep-link scrolling: /#faq etc. arrive as full page loads from other
     pages' nav (library, coaches), and the browser's native hash jump
     fires before the sections exist — so nothing scrolls. Retry until the
     target mounts, then scroll through Lenis (its raf loop overrides
     native scrollTo every frame on desktop). */
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      let attempts = 0;
      const timer = setInterval(() => {
        attempts += 1;
        const el = document.getElementById(id);
        if (el) {
          const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
          if (lenis) lenis.scrollTo(el, { offset: -84 });
          else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (el || attempts > 12) clearInterval(timer);
      }, 200);
    };
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  return (
    <div className={`min-h-screen bg-bg-primary text-foreground ${isWildcats ? 'pt-11' : ''}`}>
      {isWildcats && <WildcatsBanner />}
      <Navbar />
      <Hero />
      <StatsBar />
      <MuscleMapSection />
      <CalorieLoggingSection />
      <RyznTagSection />
      <ShareCards />
      <CalorieEngine />

      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
