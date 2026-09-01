import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnalyticsTracker } from "@/lib/analytics";
import { useLenis } from "@/lib/useLenis";
import Index from "./pages/Index.tsx";
import Mobile from "./pages/Mobile.tsx";
import Validation from "./pages/Validation.tsx";
import Analytics from "./pages/Analytics.tsx";
import Privacy from "./pages/Privacy.tsx";
import Reviews from "./pages/Reviews.tsx";
import Feedback from "./pages/Feedback.tsx";
import Coaches from "./pages/Coaches.tsx";
import NotFound from "./pages/NotFound.tsx";
import ChatBubble from "./components/ChatBubble.tsx";

// Exercise/tag system routes are lazy so a tag tap never downloads the
// marketing bundle — each page + the 239-exercise dataset code-split.
const Equipment = lazy(() => import("./pages/Equipment.tsx"));
const EquipmentIndex = lazy(() => import("./pages/EquipmentIndex.tsx"));
const MuscleMapper = lazy(() => import("./pages/MuscleMapper.tsx"));
const VideoLab = lazy(() => import("./pages/VideoLab.tsx"));
const ExerciseLibrary = lazy(() => import("./pages/ExerciseLibrary.tsx"));
const ExercisePage = lazy(() => import("./pages/ExercisePage.tsx"));
const TagSetup = lazy(() => import("./pages/TagSetup.tsx"));
const TagAdmin = lazy(() => import("./pages/TagAdmin.tsx"));

const queryClient = new QueryClient();

// Blank dark screen while a lazy route chunk loads — avoids a white flash.
const RouteFallback = () => <div className="min-h-screen bg-background" />;

/// True when the current device is a phone (not tablet). Used to
/// auto-redirect `/` visitors to `/mobile` so the 99 % of users on
/// phones land on the layout designed for them. UA sniffing is the
/// right tool here — viewport-width media queries would also
/// redirect desktop browsers in narrow windows, which is wrong.
const isMobileUA = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/// Renders the desktop landing on `/` for desktop devices, but
/// redirects phones to `/mobile`. iPads stay on desktop — the
/// landing was designed at 1200px max-width and reads fine at
/// tablet sizes.
const RootRoute = () => {
  if (isMobileUA()) {
    return <Navigate to="/mobile" replace />;
  }
  return <Index />;
};

const App = () => {
  useLenis();
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AnalyticsTracker />
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<RootRoute />} />
              <Route path="/mobile" element={<Mobile />} />
              <Route path="/wildcats" element={<Index />} />
              <Route path="/validation" element={<Validation />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/feedback" element={<Feedback />} />
              {/* UNPUBLISHED: /coaches ships in the bundle but is not
                  linked from the nav/footer yet. The iOS app's coach
                  button deep-links to /coaches#pricing. */}
              <Route path="/coaches" element={<Coaches />} />
              {/* Exercise library + NFC tag system. /scan is NOT here —
                  it's the static page at public/scan/ (vercel.json
                  excludes it from the SPA rewrite). */}
              <Route path="/equipment" element={<EquipmentIndex />} />
              <Route path="/equipment/:slug" element={<Equipment />} />
              <Route path="/exercises" element={<ExerciseLibrary />} />
              <Route path="/exercise/:slug" element={<ExercisePage />} />
              <Route path="/muscle-mapper" element={<MuscleMapper />} />
              <Route path="/video-lab" element={<VideoLab />} />
              <Route path="/tag-setup" element={<TagSetup />} />
              <Route path="/tag-admin" element={<TagAdmin />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          {/* Floating "Ask RYZN" widget — mounted outside Routes so it
              renders on every page (including /reviews, /privacy, etc.).
              Backed by /api/chat (Edge runtime → OpenAI gpt-4o-mini). */}
          <ChatBubble />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
