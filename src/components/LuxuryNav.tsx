import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import LocalizedLink from "@/components/LocalizedLink";
import { parseLocalePath } from "@/i18n/useLocalePath";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown, Sparkles, Star, Calendar } from "lucide-react";
import { useLocale, LOCALE_NAMES, LOCALE_FLAGS, type Locale } from "@/i18n";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF } from "@/lib/constants";

const LuxuryNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [topBarIndex, setTopBarIndex] = useState(0);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t, locale, setLocale } = useLocale();
  const { path: cleanPath } = parseLocalePath(location.pathname);

  const topBarMessages = [
    { icon: <Phone size={12} />, text: t.topBar.booking, href: BUSINESS_PHONE_HREF, isLink: false },
    { icon: <Sparkles size={12} />, text: t.topBar.spa, href: "/private-spa", isLink: true },
    { icon: <Star size={12} />, text: t.topBar.rating, href: "/faq", isLink: true },
    { icon: <Calendar size={12} />, text: t.topBar.events, href: "/events", isLink: true },
  ];

  const rotateTopBar = useCallback(() => {
    setTopBarIndex((prev) => (prev + 1) % topBarMessages.length);
  }, [topBarMessages.length]);

  useEffect(() => {
    const interval = setInterval(rotateTopBar, 4000);
    return () => clearInterval(interval);
  }, [rotateTopBar]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: t.nav.home, path: "/" },
    { label: t.nav.services, path: "/services" },
    { label: t.nav.spa, path: "/spa" },
    { label: t.nav.privateSpa, path: "/private-spa" },
    { label: t.nav.vipHotels, path: "/vip-hotels" },
    { label: t.nav.events, path: "/events" },
    { label: t.nav.gallery, path: "/gallery" },
    { label: t.nav.blog, path: "/blog" },
    { label: t.nav.faq, path: "/faq" },
    { label: "Cannes", path: "/about-cannes" },
    { label: t.nav.giftCard, path: "/carte-cadeau" },
    { label: t.nav.contact, path: "/contact" },
  ];

  const locales = Object.keys(LOCALE_NAMES) as Locale[];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Animated top bar */}
      <div className="hidden xl:block bg-black/90 border-b border-border/50 overflow-hidden">
        <div className="container mx-auto px-6 flex items-center justify-center h-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={topBarIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute"
            >
              {topBarMessages[topBarIndex].isLink ? (
                <LocalizedLink
                  to={topBarMessages[topBarIndex].href}
                  className="flex items-center gap-2 text-gold-light text-xs tracking-wider hover:text-primary transition-colors"
                >
                  {topBarMessages[topBarIndex].icon}
                  <span>{topBarMessages[topBarIndex].text}</span>
                </LocalizedLink>
              ) : (
                <a
                  href={topBarMessages[topBarIndex].href}
                  className="flex items-center gap-2 text-gold-light text-xs tracking-wider hover:text-primary transition-colors"
                >
                  {topBarMessages[topBarIndex].icon}
                  <span>{topBarMessages[topBarIndex].text}</span>
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 flex items-center justify-between h-20">
          <LocalizedLink to="/" className="flex flex-col items-center">
            <span className="font-heading text-xl tracking-[0.3em] gold-gradient-text font-semibold">
              ZARA ZAOTYA
            </span>
            <span className="text-[10px] tracking-[0.5em] text-gold-light uppercase">
              Beauté
            </span>
          </LocalizedLink>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-6">
            {navLinks.map((link) => (
              <LocalizedLink
                key={link.path}
                to={link.path}
                className={`text-[11px] tracking-[0.1em] 2xl:tracking-[0.15em] uppercase transition-colors duration-300 hover:text-primary whitespace-nowrap ${
                  cleanPath === link.path ? "text-primary" : "text-foreground/70"
                }`}
              >
                {link.label}
              </LocalizedLink>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-4">
            {/* Language Selector */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 text-xs tracking-wider text-foreground/70 hover:text-primary transition-colors uppercase"
              >
                {LOCALE_FLAGS[locale]}
                <ChevronDown size={12} className={`transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute top-full right-0 mt-2 bg-background border border-border shadow-xl min-w-[140px] z-50"
                  >
                    {locales.map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLocale(l); setLangOpen(false); }}
                        className={`w-full px-4 py-2 text-left text-xs tracking-wider hover:bg-secondary transition-colors flex items-center gap-3 ${
                          locale === l ? "text-primary" : "text-foreground/70"
                        }`}
                      >
                        <span className="font-semibold">{LOCALE_FLAGS[l]}</span>
                        <span>{LOCALE_NAMES[l]}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <LocalizedLink
              to="/reservation"
              className="px-6 py-2.5 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              {t.nav.bookNow}
            </LocalizedLink>
          </div>

          {/* Mobile / Tablet Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="xl:hidden text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="xl:hidden bg-background/95 backdrop-blur-md border-b border-border max-h-[80vh] overflow-y-auto"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <LocalizedLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm tracking-[0.2em] uppercase transition-colors ${
                    cleanPath === link.path ? "text-primary" : "text-foreground/70"
                  }`}
                >
                  {link.label}
                </LocalizedLink>
              ))}

              <div className="gold-separator my-2" />

              {/* Mobile Language Selector */}
              <div className="flex flex-wrap gap-2">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLocale(l); }}
                    className={`px-3 py-1.5 text-xs tracking-wider border transition-colors ${
                      locale === l ? "border-primary text-primary" : "border-border text-foreground/50 hover:border-primary/50"
                    }`}
                  >
                    {LOCALE_FLAGS[l]}
                  </button>
                ))}
              </div>

              <LocalizedLink
                to="/reservation"
                className="px-6 py-3 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold text-center"
                onClick={() => setIsOpen(false)}
              >
                {t.nav.bookNow}
              </LocalizedLink>

              <a href={BUSINESS_PHONE_HREF} className="flex items-center gap-2 text-muted-foreground text-xs">
                <Phone size={14} className="text-primary" />
                <span>{BUSINESS_PHONE}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default LuxuryNav;
