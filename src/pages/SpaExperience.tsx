import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import realJacuzziImg from "@/assets/real-jacuzzi.jpeg";
import realHammamImg from "@/assets/real-hammam-full.jpg";

import realSaunaImg from "@/assets/sauna3.jpeg";
import realDoucheImg from "@/assets/real-douche.jpg";
import realDouche2Img from "@/assets/real-douche2.jpg";
import { Droplets, Flame, Wind, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const SpaExperience = () => {
  const { t } = useLocale();

  const facilities = [
    {
      icon: Flame,
      title: t.spa.sauna.title,
      image: realSaunaImg,
      description: t.spa.sauna.description,
    },
    {
      icon: Droplets,
      title: t.spa.jacuzzi.title,
      image: realJacuzziImg,
      description: t.spa.jacuzzi.description,
    },
    {
      icon: Wind,
      title: t.spa.hammam.title,
      image: realHammamImg,
      description: t.spa.hammam.description,
    },
    {
      icon: Sparkles,
      title: t.spa.shower.title,
      image: realDouche2Img,
      description: t.spa.shower.description,
    },
  ];

  return (
    <main>
      <Helmet>
        <title>{`${t.spa.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.spa.description} />
        <meta property="og:title" content={`${t.spa.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.spa.description} />
        <link rel="canonical" href={`${SITE_URL}/spa`} />
      </Helmet>
      <PageHero
        title={t.spa.title}
        subtitle={t.spa.subtitle}
        video="/videos/tour-institut.mp4"
        ctaText={t.services.bookNow}
        ctaLink="/reservation"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.spa.label}</p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                {t.spa.heading}
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed">
                {t.spa.description}
              </p>
            </div>
          </SectionReveal>

          <div className="space-y-24">
            {facilities.map((f, i) => (
              <SectionReveal key={f.title}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <img
                      src={f.image}
                      alt={f.title}
                      className="w-full aspect-video object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <f.icon size={24} className="text-primary" />
                      <h3 className="font-heading text-2xl gold-gradient-text">{f.title}</h3>
                    </div>
                    <div className="gold-separator !mx-0 !w-12 mb-6" />
                    <p className="text-muted-foreground leading-relaxed mb-8">{f.description}</p>
                    <LocalizedLink
                      to="/reservation"
                      className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    >
                      {t.services.bookNow}
                    </LocalizedLink>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default SpaExperience;
