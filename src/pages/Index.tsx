import { useEffect } from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import ExerciseDemo from '@/components/landing/ExerciseDemo';
import MealsSection from '@/components/landing/MealsSection';
import RyznTagSection from '@/components/landing/RyznTagSection';
import CalorieEngine from '@/components/landing/CalorieEngine';
import Pricing from '@/components/landing/Pricing';
import FAQ from '@/components/landing/FAQ';
import FinalCTA from '@/components/landing/FinalCTA';
import SectionDots from '@/components/landing/SectionDots';
import { scrollToId } from '@/lib/site';
import { usePageTitle } from '@/lib/usePageTitle';
import { useSections } from '@/lib/useSections';

const LABELS = ['Start', 'Lifts', 'Meals', 'Tags', 'Calories', 'Price', 'Questions', 'Download'];

const Index = () => {
  usePageTitle(null);
  const { current, go } = useSections();

  /* Links like /#pricing arrive before the section exists, so the browser's
     own jump finds nothing. Wait for it, then go. */
  useEffect(() => {
    let timer = 0;
    const go = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      let tries = 0;
      clearInterval(timer);
      timer = window.setInterval(() => {
        tries += 1;
        if (scrollToId(id) || tries > 12) clearInterval(timer);
      }, 150);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => {
      clearInterval(timer);
      window.removeEventListener('hashchange', go);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="aura" data-at={current} />
      <Navbar />
      <main id="main" className="relative z-[1]">
        <Hero next={() => go(1)} />
        <ExerciseDemo />
        <MealsSection />
        <RyznTagSection />
        <CalorieEngine />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <SectionDots labels={LABELS} current={current} go={go} />
    </>
  );
};

export default Index;
