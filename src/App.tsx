import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Index from "./pages/Index";
import Articles from "./pages/Articles";
import Article from "./pages/Article";
import Updates from "./pages/Updates";
import Packd from "./pages/Packd";
import PackdPrivacy from "./pages/packd/Privacy";
import PackdTerms from "./pages/packd/Terms";
import Exoreader from "./pages/exoreader/Exoreader";
import ExoreaderPrivacy from "./pages/exoreader/Privacy";
import ExoreaderTerms from "./pages/exoreader/Terms";
import RavioloLanding from "./pages/raviolo/RavioloLanding";
import RavioloPrivacy from "./pages/raviolo/Privacy";
import RavioloTerms from "./pages/raviolo/Terms";
import CiappittiLanding from "./pages/ciappitti/CiappittiLanding";
import CiappittiPrivacy from "./pages/ciappitti/Privacy";
import CiappittiSupport from "./pages/ciappitti/Support";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

declare global {
  interface Window {
    __applyTheme?: () => void;
  }
}

// The theme script in index.html picks light or dark from the system and the
// path. Run it again on every client-side navigation, so moving between a
// light-only app page and the rest of the site switches the theme too.
const ThemeSync = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.__applyTheme?.();
  }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ThemeSync />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/packd" element={<Packd />} />
          <Route path="/packd/privacy" element={<PackdPrivacy />} />
          <Route path="/packd/terms" element={<PackdTerms />} />
          <Route path="/exoreader" element={<Exoreader />} />
          <Route path="/exoreader/privacy" element={<ExoreaderPrivacy />} />
          <Route path="/exoreader/terms" element={<ExoreaderTerms />} />
          <Route path="/raviolo" element={<RavioloLanding />} />
          <Route path="/raviolo/privacy" element={<RavioloPrivacy />} />
          <Route path="/raviolo/terms" element={<RavioloTerms />} />
          <Route path="/ciappitti" element={<CiappittiLanding />} />
          <Route path="/ciappitti/privacy" element={<CiappittiPrivacy />} />
          <Route path="/ciappitti/support" element={<CiappittiSupport />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
