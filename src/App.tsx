import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LuxuryNav from "@/components/LuxuryNav";
import LuxuryFooter from "@/components/LuxuryFooter";
import ChatBot from "@/components/ChatBot";
import SchemaOrg from "@/components/SchemaOrg";
import HreflangTags from "@/components/HreflangTags";
import Index from "./pages/Index";
import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LanguageProvider, useLocale } from "./i18n/LanguageProvider";
import LocalizedLink from "@/components/LocalizedLink";

// Lazy-loaded pages for code splitting
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const SpaExperience = lazy(() => import("./pages/SpaExperience"));
const PrivateSpa = lazy(() => import("./pages/PrivateSpa"));
const VipHotels = lazy(() => import("./pages/VipHotels"));
const Events = lazy(() => import("./pages/Events"));
const AboutCannes = lazy(() => import("./pages/AboutCannes"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Blog = lazy(() => import("./pages/Blog"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));
const BestSpaCannes = lazy(() => import("./pages/BestSpaCannes"));
const MentionsLegales = lazy(() => import("./pages/MentionsLegales"));
const PolitiqueConfidentialite = lazy(() => import("./pages/PolitiqueConfidentialite"));
const Booking = lazy(() => import("./pages/Booking"));
const GiftCard = lazy(() => import("./pages/GiftCard"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const StickyMobileBooking = () => {
  const { t } = useLocale();
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 bg-background/95 backdrop-blur-md border-t border-border lg:hidden">
      <LocalizedLink
        to="/reservation"
        className="block w-full py-3 text-center text-xs font-semibold tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground active:scale-95 transition-transform"
      >
        {t.nav.bookNow}
      </LocalizedLink>
    </div>
  );
};

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center">
      <div className="gold-separator mb-4" />
      <p className="text-muted-foreground text-sm tracking-widest uppercase">Loading...</p>
    </div>
  </div>
);

const appRoutes = (
  <>
    <Route index element={<Index />} />
    <Route path="services" element={<Services />} />
    <Route path="services/:slug" element={<ServiceDetail />} />
    <Route path="spa" element={<SpaExperience />} />
    <Route path="private-spa" element={<PrivateSpa />} />
    <Route path="vip-hotels" element={<VipHotels />} />
    <Route path="events" element={<Events />} />
    <Route path="about-cannes" element={<AboutCannes />} />
    <Route path="gallery" element={<Gallery />} />
    <Route path="blog" element={<Blog />} />
    <Route path="faq" element={<FAQ />} />
    <Route path="contact" element={<Contact />} />
    <Route path="reservation" element={<Booking />} />
    <Route path="carte-cadeau" element={<GiftCard />} />
    <Route path="meilleur-spa-cannes" element={<BestSpaCannes />} />
    <Route path="mentions-legales" element={<MentionsLegales />} />
    <Route path="politique-confidentialite" element={<PolitiqueConfidentialite />} />
    <Route path="*" element={<NotFound />} />
  </>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LanguageProvider>
          <ScrollToTop />
          <SchemaOrg />
          <HreflangTags />
          <LuxuryNav />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* French (default, no prefix) */}
              <Route path="/*" element={<Routes>{appRoutes}</Routes>} />
              {/* Other languages with /:lang prefix */}
              <Route path="/en/*" element={<Routes>{appRoutes}</Routes>} />
              <Route path="/it/*" element={<Routes>{appRoutes}</Routes>} />
              <Route path="/ar/*" element={<Routes>{appRoutes}</Routes>} />
              <Route path="/ru/*" element={<Routes>{appRoutes}</Routes>} />
              <Route path="/zh/*" element={<Routes>{appRoutes}</Routes>} />
            </Routes>
          </Suspense>
          <StickyMobileBooking />
          <ChatBot />
          <LuxuryFooter />
        </LanguageProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
