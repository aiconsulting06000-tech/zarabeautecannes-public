import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import LocalizedLink from "@/components/LocalizedLink";
import SectionReveal from "@/components/SectionReveal";
import ServiceCard from "@/components/ServiceCard";
import heroImg from "@/assets/hero-spa.jpg";
import zaraImg from "@/assets/real-zara.png";
import massageImg from "@/assets/hero-spa.jpg";
import facialImg from "@/assets/facial-treatment.jpg";
import hairImg from "@/assets/coiffeur.jpeg";
import manicureImg from "@/assets/service-manucure.jpg";
import jacuzziImg from "@/assets/spa-jacuzzi.jpg";
import beautyImg from "@/assets/epilation-1-scaled.jpeg";
import hammamImg from "@/assets/real-hammam-full.jpg";
import privateSpaImg from "@/assets/private-spa.jpg";
import saunaImg from "@/assets/sauna3.jpeg";
import extensionsImg from "@/assets/cheveuxondules.jpeg";
import keratinImg from "@/assets/Lissage_Bresilien-767x575@2x.jpg";
import { Sparkles, Droplets, Flame, Wind, Star } from "lucide-react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import { Helmet } from "react-helmet-async";
import ReviewsSection from "@/components/ReviewsSection";

const heroVideos = ["/videos/hero-1.mp4", "/videos/hero-2.mp4"];

const Index = () => {
  const { t } = useLocale();
  const videoRefA = useRef<HTMLVideoElement>(null);
  const videoRefB = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState(0);

  useEffect(() => {
    // Start playing the first video
    videoRefA.current?.play().catch(() => {});
  }, []);

  const handleVideoEnd = () => {
    setActiveVideo((prev) => {
      const next = prev === 0 ? 1 : 0;
      const nextRef = next === 0 ? videoRefA : videoRefB;
      nextRef.current?.play().catch(() => {});
      return next;
    });
  };

  const services = [
    { title: t.services.massages.title, description: t.services.massages.subtitle, image: massageImg, link: "/services/massages" },
    { title: t.services.facials.title, description: t.services.facials.subtitle, image: facialImg, link: "/services/facial-treatments" },
    { title: t.services.hair.title, description: t.services.hair.subtitle, image: hairImg, link: "/services/hair-services" },
    { title: t.services.nails.title, description: t.services.nails.subtitle, image: manicureImg, link: "/services/manicure-nails" },
    { title: t.services.beauty.title, description: t.services.beauty.subtitle, image: beautyImg, link: "/services/beauty-treatments" },
    { title: t.services.keratinStraightening.title, description: t.services.keratinStraightening.subtitle, image: keratinImg, link: "/services/lissage-bresilien-keratine" },
    { title: t.services.extensions.title, description: t.services.extensions.subtitle, image: extensionsImg, link: "/services/extensions-cheveux" },
    { title: t.spa.title, description: t.spa.subtitle, image: jacuzziImg, link: "/spa" },
  ];

  const facilities = [
    { icon: Droplets, label: t.spa.jacuzzi.title, desc: t.spa.jacuzzi.description.substring(0, 30) + "…" },
    { icon: Flame, label: t.spa.sauna.title, desc: t.spa.sauna.description.substring(0, 30) + "…" },
    { icon: Wind, label: t.spa.hammam.title, desc: t.spa.hammam.description.substring(0, 30) + "…" },
    { icon: Sparkles, label: t.spa.shower.title, desc: t.spa.shower.description.substring(0, 30) + "…" },
  ];

  return (
    <main>
      <Helmet>
        <title>{`${t.hero.title} | ${t.hero.subtitle}`}</title>
        <meta name="description" content={t.hero.description} />
        <meta property="og:title" content={`${t.hero.title} | ${t.hero.subtitle}`} />
        <meta property="og:description" content={t.hero.description} />
        <link rel="canonical" href={SITE_URL} />
      </Helmet>
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Dual video hero that alternates between two clips */}
        <video
          ref={videoRefA}
          muted
          playsInline
          poster={heroImg}
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-[2000ms] scale-[2.1] ${activeVideo === 0 ? "opacity-100" : "opacity-0"}`}
          onEnded={handleVideoEnd}
        >
          <source src="/videos/hero-1.mp4" type="video/mp4" />
        </video>
        <video
          ref={videoRefB}
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-[2000ms] scale-[2.1] ${activeVideo === 1 ? "opacity-100" : "opacity-0"}`}
          onEnded={handleVideoEnd}
        >
          <source src="/videos/hero-2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 luxury-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="gold-separator mb-10"
            />
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl gold-gradient-text mb-4 leading-[1.1] tracking-wide">
              Zara Zaotya
            </h1>
            <p className="text-xs md:text-sm tracking-[0.6em] uppercase text-gold-light mb-8 font-light">
              {t.hero.tagline}
            </p>
            <p className="font-heading text-lg md:text-2xl text-foreground/80 italic mb-4">
              {t.hero.subtitle}
            </p>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-12">
              {t.hero.description}
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <LocalizedLink
                to="/reservation"
                className="inline-block px-12 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {t.hero.cta}
              </LocalizedLink>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.about.label}</p>
                <h2 className="font-heading text-3xl md:text-5xl gold-gradient-text mb-8 leading-tight">
                  {t.about.title}
                </h2>
                <div className="gold-separator !mx-0 mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.about.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {t.about.facilities}
                </p>
                <LocalizedLink
                  to="/spa"
                  className="inline-block text-xs tracking-[0.2em] uppercase text-primary border border-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.common.discover}
                </LocalizedLink>
              </div>
              <div className="relative">
                <img
                  src={zaraImg}
                  alt="Zara — Fondatrice de Zara Zaotya Beauté Cannes"
                  className="w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.services.label}</p>
              <h2 className="font-heading text-3xl md:text-5xl gold-gradient-text mb-6">
                {t.services.title}
              </h2>
              <div className="gold-separator mb-6" />
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t.services.subtitle}
              </p>
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* SPA FACILITIES */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img
                  src={jacuzziImg}
                  alt="Jacuzzi at Zara Zaotya Beauté"
                  className="w-full aspect-square object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.spa.label}</p>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-8 leading-tight">
                  {t.spa.heading}
                </h2>
                <div className="gold-separator !mx-0 mb-8" />
                <div className="grid grid-cols-2 gap-6 mb-8">
                  {facilities.map((f) => (
                    <div key={f.label} className="flex items-start gap-3">
                      <f.icon size={20} className="text-primary mt-1 shrink-0" />
                      <div>
                        <p className="text-foreground font-medium text-sm">{f.label}</p>
                        <p className="text-muted-foreground text-xs">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <LocalizedLink
                  to="/spa"
                  className="inline-block text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground px-8 py-3 font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.common.discover}
                </LocalizedLink>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* PRIVATE SPA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <img src={privateSpaImg} alt="Private spa" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 container mx-auto px-6">
          <SectionReveal>
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.privateSpa.label}</p>
              <h2 className="font-heading text-3xl md:text-5xl gold-gradient-text mb-6">
                {t.privateSpa.heading}
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-foreground/80 leading-relaxed mb-8">
                {t.privateSpa.description}
              </p>
              <LocalizedLink
                to="/private-spa"
                className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                {t.common.learnMore}
              </LocalizedLink>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* VIP HOTELS */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.vipHotels.label}</p>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-8 leading-tight">
                  {t.vipHotels.heading}
                </h2>
                <div className="gold-separator !mx-0 mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.vipHotels.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {t.vipHotels.description2}
                </p>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="text-primary fill-primary" />
                  ))}
                </div>
              </div>
              <div className="relative">
                <img
                  src={beautyImg}
                  alt="Premium beauty products"
                  className="w-full aspect-[4/5] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* REVIEWS */}
      <ReviewsSection />

      {/* AI-FRIENDLY SUMMARY — structured, factual, citable content */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="max-w-4xl mx-auto">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4 text-center">{t.aiSummary.label}</p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-8 text-center leading-tight">
                {t.aiSummary.title}
              </h2>
              <div className="gold-separator mb-10" />
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">{t.aiSummary.label}</strong> {t.aiSummary.intro}
                </p>
                <p>
                  {t.aiSummary.services}
                </p>
                <p>
                  {t.aiSummary.spa}
                </p>
                <p>
                  {t.aiSummary.international}
                </p>
                <p>
                  {t.aiSummary.events}
                </p>
                <p>
                  <strong className="text-foreground">{t.contact.hours}:</strong> {t.aiSummary.hours}<br />
                  <strong className="text-foreground">Tel:</strong> <a href="tel:+33979168693" className="text-primary hover:underline">{t.aiSummary.phone}</a><br />
                  <strong className="text-foreground">Adresse:</strong> {t.aiSummary.address}<br />
                  <strong className="text-foreground">{t.footer.reservation}:</strong> <LocalizedLink to="/reservation" className="text-primary hover:underline">{t.aiSummary.booking}</LocalizedLink>
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-heading text-3xl md:text-5xl gold-gradient-text mb-6">
                {t.common.bookAppointment}
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-10">
                {t.footer.tagline}
              </p>
              <LocalizedLink
                to="/reservation"
                className="inline-block px-12 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {t.common.bookAppointment}
              </LocalizedLink>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default Index;
