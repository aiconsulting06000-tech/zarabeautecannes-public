import { Helmet } from "react-helmet-async";
import ServiceCard from "@/components/ServiceCard";
import SectionReveal from "@/components/SectionReveal";
import PageHero from "@/components/PageHero";
import massageImg from "@/assets/hero-spa.jpg";
import facialImg from "@/assets/facial-treatment.jpg";
import hairImg from "@/assets/coiffeur.jpeg";
import jacuzziImg from "@/assets/spa-jacuzzi.jpg";
import realSalonImg from "@/assets/real-salon.jpeg";
import realLevresImg from "@/assets/real-levres.png";
import bronzageBioImg from "@/assets/service-bronzage-bio.jpg";
import manucureImg from "@/assets/service-manucure.jpg";
import drainageImg from "@/assets/femme-massage-drainage-lymphatique.avif";
import bodyScrubImg from "@/assets/service-body-scrub.jpg";
import eyelashImg from "@/assets/service-eyelash-extensions.jpg";
import beautyTreatmentImg from "@/assets/epilation-1-scaled.jpeg";
import extensionsImg from "@/assets/cheveuxondules.jpeg";
import botoxHairImg from "@/assets/cheveux-impeccables-apres-soins-de-cheveux-botox.jpg";
import hairSpaImg from "@/assets/hairspa.png";
import keratinImg from "@/assets/Lissage_Bresilien-767x575@2x.jpg";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";
import { Gift } from "lucide-react";

const Services = () => {
  const { t } = useLocale();

  const services = [
    { title: t.services.massages.title, description: t.services.massages.subtitle, image: massageImg, link: "/services/massages" },
    { title: t.services.facials.title, description: t.services.facials.subtitle, image: facialImg, link: "/services/facial-treatments" },
    { title: t.services.hair.title, description: t.services.hair.subtitle, image: hairImg, link: "/services/hair-services" },
    { title: t.services.nails.title, description: t.services.nails.subtitle, image: manucureImg, link: "/services/manicure-nails" },
    { title: t.services.beauty.title, description: t.services.beauty.subtitle, image: beautyTreatmentImg, link: "/services/beauty-treatments" },
    { title: t.services.drainage.title, description: t.services.drainage.subtitle, image: drainageImg, link: "/services/drainage-lymphatique" },
    { title: t.services.lashes.title, description: t.services.lashes.subtitle, image: eyelashImg, link: "/services/extensions-cils" },
    { title: t.services.semipermanent.title, description: t.services.semipermanent.subtitle, image: realLevresImg, link: "/services/maquillage-semi-permanent" },
    { title: t.services.bodyTreatments.title, description: t.services.bodyTreatments.subtitle, image: bodyScrubImg, link: "/services/gommages-rituels-corps" },
    { title: t.services.tanning.title, description: t.services.tanning.subtitle, image: bronzageBioImg, link: "/services/bronzage-bio" },
    { title: t.services.extensions.title, description: t.services.extensions.subtitle, image: extensionsImg, link: "/services/extensions-cheveux" },
    { title: t.services.botoxHair.title, description: t.services.botoxHair.subtitle, image: botoxHairImg, link: "/services/botox-cheveux" },
    { title: t.services.hairSpa.title, description: t.services.hairSpa.subtitle, image: hairSpaImg, link: "/services/hair-spa" },
    { title: t.services.keratinStraightening.title, description: t.services.keratinStraightening.subtitle, image: keratinImg, link: "/services/lissage-bresilien-keratine" },
    { title: t.spa.title, description: t.spa.subtitle, image: jacuzziImg, link: "/spa" },
  ];

  return (
    <main>
      <Helmet>
        <title>{`${t.services.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.services.subtitle} />
        <meta property="og:title" content={`${t.services.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.services.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/services`} />
      </Helmet>
      <PageHero
        title={t.services.title}
        subtitle={t.services.subtitle}
        image={realSalonImg}
      />
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.services.label}</p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                {t.services.title}
              </h2>
              <div className="gold-separator" />
            </div>
          </SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.1} />
            ))}
          </div>
          <SectionReveal>
            <div className="mt-20 relative overflow-hidden rounded-lg border border-primary/30 bg-gradient-to-r from-secondary via-background to-secondary p-10 md:p-16 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(200,165,90,0.08),transparent_60%)]" />
              <div className="relative z-10">
                <Gift size={48} className="mx-auto text-primary mb-6" />
                <h3 className="font-heading text-2xl md:text-3xl gold-gradient-text mb-4">
                  {t.giftCard.bannerTitle}
                </h3>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                  {t.giftCard.bannerDescription}
                </p>
                <LocalizedLink
                  to="/carte-cadeau"
                  className="inline-block px-8 py-3.5 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.giftCard.bannerCta}
                </LocalizedLink>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default Services;
