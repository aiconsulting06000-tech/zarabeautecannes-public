import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import spasPalaceImg from "@/assets/spas-palace-hero.jpg";
import hotelMajesticImg from "@/assets/hotel-majestic-seaview.jpg";
import { Star, Crown, Globe, Clock } from "lucide-react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const VipHotels = () => {
  const { t } = useLocale();

  const features = [
    { icon: Crown, title: t.vipHotels.features.priority.title, description: t.vipHotels.features.priority.description },
    { icon: Globe, title: t.vipHotels.features.international.title, description: t.vipHotels.features.international.description },
    { icon: Clock, title: t.vipHotels.features.flexible.title, description: t.vipHotels.features.flexible.description },
    { icon: Star, title: t.vipHotels.features.bespoke.title, description: t.vipHotels.features.bespoke.description },
  ];

  return (
    <main>
      <Helmet>
        <title>{`${t.vipHotels.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.vipHotels.description} />
        <meta property="og:title" content={`${t.vipHotels.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.vipHotels.description} />
        <link rel="canonical" href={`${SITE_URL}/vip-hotels`} />
      </Helmet>
      <PageHero
        title={t.vipHotels.title}
        subtitle={t.vipHotels.subtitle}
        image={spasPalaceImg}
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.vipHotels.label}</p>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6 leading-tight">
                  {t.vipHotels.heading}
                </h2>
                <div className="gold-separator !mx-0 mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.vipHotels.description}
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t.vipHotels.description2}
                </p>
                <div className="flex items-center gap-2 mb-8">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={18} className="text-primary fill-primary" />
                  ))}
                </div>
                <LocalizedLink
                  to="/reservation"
                  className="inline-block text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground px-8 py-3 font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.common.bookAppointment}
                </LocalizedLink>
              </div>
              <img src={hotelMajesticImg} alt="Suite Majestic Cannes — Vue mer" className="w-full aspect-[4/5] object-cover" loading="lazy" />
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f) => (
                <div key={f.title} className="bg-secondary border border-border p-6 text-center group hover:border-primary transition-colors duration-300">
                  <f.icon size={28} className="text-primary mx-auto mb-4" />
                  <h3 className="font-heading text-lg text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm">{f.description}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default VipHotels;
