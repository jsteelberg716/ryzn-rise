import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnalyticsTracker } from '@/lib/analytics';
import { useLenis } from '@/lib/useLenis';

// Every page is its own chunk: a tag tap at the gym never downloads the
// home page, and the home page never downloads the 238-exercise list.
const Index = lazy(() => import('./pages/Index'));
const Validation = lazy(() => import('./pages/Validation'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Reviews = lazy(() => import('./pages/Reviews'));
const Feedback = lazy(() => import('./pages/Feedback'));
const Equipment = lazy(() => import('./pages/Equipment'));
const EquipmentIndex = lazy(() => import('./pages/EquipmentIndex'));
const MuscleMapper = lazy(() => import('./pages/MuscleMapper'));
const ExerciseLibrary = lazy(() => import('./pages/ExerciseLibrary'));
const ExercisePage = lazy(() => import('./pages/ExercisePage'));
const TagSetup = lazy(() => import('./pages/TagSetup'));
const TagAdmin = lazy(() => import('./pages/TagAdmin'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ChatBubble = lazy(() => import('./components/ChatBubble'));

/** Pages that are gone. vercel.json sends these home at the edge; this covers
 *  local development and links clicked inside the site. */
const RETIRED = ['/coaches', '/wildcats', '/mobile', '/video-lab', '/team', '/leaderboard'];

/** The question button waits until the page itself is done. It stays off the
 *  exercise and tag pages, where someone is standing at a machine. */
const LateChat = () => {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(t);
  }, []);
  if (!ready || !['/', '/validation', '/reviews', '/privacy'].includes(pathname)) return null;
  return (
    <Suspense fallback={null}>
      <ChatBubble />
    </Suspense>
  );
};

const App = () => {
  useLenis();
  return (
    <BrowserRouter>
      <AnalyticsTracker />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/validation" element={<Validation />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/feedback" element={<Feedback />} />
          {/* Exercise library and tags. /scan is not here: it is the static
              page at public/scan/, which vercel.json serves directly. */}
          <Route path="/exercises" element={<ExerciseLibrary />} />
          <Route path="/exercise/:slug" element={<ExercisePage />} />
          <Route path="/equipment" element={<EquipmentIndex />} />
          <Route path="/equipment/:slug" element={<Equipment />} />
          <Route path="/tag-setup" element={<TagSetup />} />
          <Route path="/tag-admin" element={<TagAdmin />} />
          <Route path="/muscle-mapper" element={<MuscleMapper />} />
          {RETIRED.map((path) => (
            <Route key={path} path={path} element={<Navigate to="/" replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <LateChat />
    </BrowserRouter>
  );
};

export default App;
