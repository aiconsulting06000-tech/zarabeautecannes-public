import { Helmet } from "react-helmet-async";
import LocalizedLink from "@/components/LocalizedLink";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import cannesCroisetteImg from "@/assets/cannes-croisette.jpg";
import cannesAerialImg from "@/assets/cannes-croisette-aerial.png";
import cannesRueAntibesImg from "@/assets/cannes-rue-antibes.jpeg";
import cannesPalaisImg from "@/assets/cannes-palais.jpeg";
import cannesIlesLerinsImg from "@/assets/cannes-iles-lerins.jpg";
import cannesVieuxPortImg from "@/assets/cannes-vieux-port.jpeg";
import cannesLifestyleImg from "@/assets/cannes-lifestyle.jpg";
import { MapPin, Sun, Building2, Anchor, Sparkles, Globe } from "lucide-react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";

const AboutCannes = () => {
  const { t } = useLocale();

  return (
    <main>
      <Helmet>
        <title>{t.aboutCannes.heroTitle} | Zara Zaotya Beauté Cannes</title>
        <meta
          name="description"
          content={t.aboutCannes.metaDescription}
        />
        <meta property="og:title" content={`${t.aboutCannes.heroTitle} | Zara Zaotya Beauté`} />
        <meta
          property="og:description"
          content={t.aboutCannes.metaDescription}
        />
        <link rel="canonical" href={`${SITE_URL}/about-cannes`} />
      </Helmet>

      <PageHero
        title={t.aboutCannes.heroTitle}
        subtitle={t.aboutCannes.heroSubtitle}
        image={cannesAerialImg}
      />

      {/* La Croisette */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Globe size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.croisette.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.croisette.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.croisette.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.croisette.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.croisette.cta}
                </p>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src={cannesCroisetteImg}
                  alt="La Croisette, boulevard mythique de Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Rue d'Antibes */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.rueAntibes.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.rueAntibes.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.rueAntibes.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.rueAntibes.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.rueAntibes.cta}
                </p>
              </div>
              <div className="relative overflow-hidden lg:order-1">
                <img
                  src={cannesRueAntibesImg}
                  alt="Rue d'Antibes, cœur commerçant de Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Palais des Festivals */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.palais.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.palais.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.palais.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.palais.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.palais.cta}
                </p>
                <LocalizedLink
                  to="/events"
                  className="inline-block mt-8 text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.aboutCannes.palais.linkText}
                </LocalizedLink>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src={cannesPalaisImg}
                  alt="Palais des Festivals de Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Les Îles de Lérins */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <Sun size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.iles.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.iles.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.iles.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.iles.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.iles.cta}
                </p>
                <LocalizedLink
                  to="/spa"
                  className="inline-block mt-8 text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.aboutCannes.iles.linkText}
                </LocalizedLink>
              </div>
              <div className="relative overflow-hidden lg:order-1">
                <img
                  src={cannesIlesLerinsImg}
                  alt="Les Îles de Lérins au large de Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Le Vieux Port */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Anchor size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.vieuxPort.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.vieuxPort.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.vieuxPort.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.vieuxPort.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.vieuxPort.cta}
                </p>
                <LocalizedLink
                  to="/vip-hotels"
                  className="inline-block mt-8 text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.aboutCannes.vieuxPort.linkText}
                </LocalizedLink>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src={cannesVieuxPortImg}
                  alt="Le Vieux Port de Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Lifestyle & Bien-être */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles size={24} className="text-primary" />
                  <p className="text-xs tracking-[0.4em] uppercase text-primary">
                    {t.aboutCannes.lifestyle.label}
                  </p>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  {t.aboutCannes.lifestyle.title}
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.lifestyle.p1}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.aboutCannes.lifestyle.p2}
                </p>
                <p className="text-foreground/80 leading-relaxed italic">
                  {t.aboutCannes.lifestyle.cta}
                </p>
                <LocalizedLink
                  to="/services"
                  className="inline-block mt-8 text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.aboutCannes.lifestyle.linkText}
                </LocalizedLink>
              </div>
              <div className="relative overflow-hidden lg:order-1">
                <img
                  src={cannesLifestyleImg}
                  alt="Bien-être et lifestyle à Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary))_0%,transparent_50%)]" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto">
              <div className="gold-separator mb-8" />
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                {t.aboutCannes.ctaSection.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t.aboutCannes.ctaSection.description}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10">
                {t.contact.address}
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

export default AboutCannes;
