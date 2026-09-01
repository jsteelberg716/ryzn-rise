import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnalyticsTracker } from "@/lib/analytics";
import { useLenis } from "@/lib/useLenis";

// Every route is lazy so light routes (equipment tag pages) never download
// the marketing bundle. Keep new pages lazy too.
const Index = lazy(() => import("./pages/Index.tsx"));
const Validation = lazy(() => import("./pages/Validation.tsx"));
const Analytics = lazy(() => import("./pages/Analytics.tsx"));
const Privacy = lazy(() => import("./pages/Privacy.tsx"));
const Equipment = lazy(() => import("./pages/Equipment.tsx"));
const EquipmentIndex = lazy(() => import("./pages/EquipmentIndex.tsx"));
const MuscleMapper = lazy(() => import("./pages/MuscleMapper.tsx"));
const VideoLab = lazy(() => import("./pages/VideoLab.tsx"));
const ExerciseLibrary = lazy(() => import("./pages/ExerciseLibrary.tsx"));
const ExercisePage = lazy(() => import("./pages/ExercisePage.tsx"));
const TagSetup = lazy(() => import("./pages/TagSetup.tsx"));
const Scan = lazy(() => import("./pages/Scan.tsx"));
const TagAdmin = lazy(() => import("./pages/TagAdmin.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));

const queryClient = new QueryClient();

// Blank dark screen while a route chunk loads — avoids a white flash.
const RouteFallback = () => <div className="min-h-screen bg-background" />;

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
              <Route path="/" element={<Index />} />
              <Route path="/wildcats" element={<Index />} />
              <Route path="/validation" element={<Validation />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/equipment" element={<EquipmentIndex />} />
              <Route path="/equipment/:slug" element={<Equipment />} />
              <Route path="/muscle-mapper" element={<MuscleMapper />} />
              <Route path="/video-lab" element={<VideoLab />} />
              <Route path="/exercises" element={<ExerciseLibrary />} />
              <Route path="/exercise/:slug" element={<ExercisePage />} />
              <Route path="/tag-setup" element={<TagSetup />} />
              <Route path="/scan" element={<Scan />} />
              <Route path="/tag-admin" element={<TagAdmin />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
