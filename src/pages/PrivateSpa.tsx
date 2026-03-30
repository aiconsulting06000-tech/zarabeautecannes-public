import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import privateSpaImg from "@/assets/private-spa.jpg";
import realJacuzziImg from "@/assets/real-jacuzzi.jpeg";
import realSaunaImg from "@/assets/sauna3.jpeg";
import realHammamImg from "@/assets/real-hammam-full.jpg";
import realDoucheImg from "@/assets/real-douche.jpg";

import { Heart, Users, Crown, Gift } from "lucide-react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const PrivateSpa = () => {
  const { t } = useLocale();

  const occasions = [
    { icon: Heart, title: t.privateSpa.occasions.couples.title, description: t.privateSpa.occasions.couples.description },
    { icon: Crown, title: t.privateSpa.occasions.vip.title, description: t.privateSpa.occasions.vip.description },
    { icon: Users, title: t.privateSpa.occasions.relaxation.title, description: t.privateSpa.occasions.relaxation.description },
    { icon: Gift, title: t.privateSpa.occasions.special.title, description: t.privateSpa.occasions.special.description },
  ];

  return (
    <main>
      <Helmet>
        <title>{`${t.privateSpa.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.privateSpa.description} />
        <meta property="og:title" content={`${t.privateSpa.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.privateSpa.description} />
        <link rel="canonical" href={`${SITE_URL}/private-spa`} />
      </Helmet>
      <PageHero
        title={t.privateSpa.title}
        subtitle={t.privateSpa.subtitle}
        image={privateSpaImg}
        ctaText={t.privateSpa.cta}
        ctaLink="/reservation"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.privateSpa.label}</p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                {t.privateSpa.heading}
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed">
                {t.privateSpa.description}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
              {occasions.map((o) => (
                <div key={o.title} className="bg-secondary border border-border p-8 group hover:border-primary transition-colors duration-300">
                  <o.icon size={28} className="text-primary mb-4" />
                  <h3 className="font-heading text-xl text-foreground mb-3">{o.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{o.description}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <img src={realJacuzziImg} alt="Jacuzzi privatif — Zara Beauté Cannes" className="w-full aspect-[4/3] object-cover" loading="lazy" />
              <img src={realSaunaImg} alt="Sauna infrarouge — Spa privatif Cannes" className="w-full aspect-[4/3] object-cover" loading="lazy" />
              <img src={realHammamImg} alt="Hammam traditionnel — Spa privatif Cannes" className="w-full aspect-[4/3] object-cover" loading="lazy" />
              <img src={realDoucheImg} alt="Douche sensorielle — Institut Cannes" className="w-full aspect-[4/3] object-cover" loading="lazy" />
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="text-center mt-16">
              <LocalizedLink
                to="/reservation"
                className="inline-block px-12 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {t.privateSpa.cta}
              </LocalizedLink>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default PrivateSpa;
