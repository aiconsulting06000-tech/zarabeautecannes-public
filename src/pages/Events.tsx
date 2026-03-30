import { useLocale } from "@/i18n";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import cannesPalaisImg from "@/assets/cannes-palais.jpeg";
import eventFestivalImg from "@/assets/event-festival-cannes.png";
import eventMipimImg from "@/assets/event-mipim.png";
import eventLionsImg from "@/assets/event-cannes-lions.png";
import eventYachtImg from "@/assets/event-yachting-festival.png";
import eventMipcomImg from "@/assets/event-mipcom.png";
import eventMidemImg from "@/assets/event-midem.png";
import eventIltmImg from "@/assets/event-iltm.png";
import { Film, Building2, Lightbulb, Anchor, Calendar, Tv, Music, Plane } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const eventCards = [
  {
    key: "filmFestival" as const,
    icon: Film,
    image: eventFestivalImg,
  },
  {
    key: "mipim" as const,
    icon: Building2,
    image: eventMipimImg,
  },
  {
    key: "cannesLions" as const,
    icon: Lightbulb,
    image: eventLionsImg,
  },
  {
    key: "mipcom" as const,
    icon: Tv,
    image: eventMipcomImg,
  },
  {
    key: "midem" as const,
    icon: Music,
    image: eventMidemImg,
  },
  {
    key: "iltm" as const,
    icon: Plane,
    image: eventIltmImg,
  },
];

const Events = () => {
  const { t } = useLocale();

  return (
    <main>
      <Helmet>
        <title>{`${t.events.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.events.description} />
        <meta property="og:title" content={`${t.events.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.events.description} />
        <link rel="canonical" href={`${SITE_URL}/events`} />
      </Helmet>
      <PageHero
        title={t.events.title}
        subtitle={t.events.subtitle}
        image={cannesPalaisImg}
      />

      {/* Introduction */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                {t.events.label}
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                {t.events.heading}
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed">
                {t.events.description}
              </p>
            </div>
          </SectionReveal>

          {/* Event Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventCards.map((event, i) => {
              const eventData = t.events[event.key];
              const Icon = event.icon;
              return (
                <SectionReveal key={event.key} delay={i * 0.15}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-secondary border border-border overflow-hidden h-full flex flex-col"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={event.image}
                        alt={eventData.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40" />
                      <div className="absolute top-4 right-4 gold-gradient-bg p-3">
                        <Icon size={20} className="text-primary-foreground" />
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <div className="flex items-center gap-2 text-white/90">
                          <Calendar size={14} />
                          <span className="text-xs tracking-[0.2em] uppercase font-light">
                            {eventData.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <h3 className="font-heading text-xl gold-gradient-text mb-4">
                        {eventData.title}
                      </h3>
                      <div className="gold-separator !mx-0 !w-10 mb-4" />
                      <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                        {eventData.description}
                      </p>
                    </div>
                  </motion.div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Villa & Yacht Services */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative overflow-hidden">
                <img
                  src={eventYachtImg}
                  alt={t.events.villaYacht.title}
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <Anchor size={32} className="text-primary" />
                </div>
              </div>
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                  {t.events.label}
                </p>
                <h3 className="font-heading text-2xl md:text-3xl gold-gradient-text mb-6">
                  {t.events.villaYacht.title}
                </h3>
                <div className="gold-separator !mx-0 !w-12 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-10">
                  {t.events.villaYacht.description}
                </p>
                <LocalizedLink
                  to="/reservation"
                  className="inline-block px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.events.cta}
                </LocalizedLink>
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
                {t.events.cta}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10">
                {t.events.description}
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

export default Events;
