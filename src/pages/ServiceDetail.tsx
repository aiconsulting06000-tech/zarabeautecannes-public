import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import massageImg from "@/assets/hero-spa.jpg";
import facialImg from "@/assets/facial-treatment.jpg";
import hairImg from "@/assets/coiffeur.jpeg";
import realLevresImg from "@/assets/real-levres.png";
import manucureImg from "@/assets/service-manucure.jpg";
import drainageImg from "@/assets/femme-massage-drainage-lymphatique.avif";
import bronzageBioImg from "@/assets/service-bronzage-bio.jpg";
import bodyScrubImg from "@/assets/service-body-scrub.jpg";
import eyelashImg from "@/assets/service-eyelash-extensions.jpg";
import beautyTreatmentImg from "@/assets/epilation-1-scaled.jpeg";
import extensionsImg from "@/assets/cheveuxondules.jpeg";
import botoxHairImg from "@/assets/cheveux-impeccables-apres-soins-de-cheveux-botox.jpg";
import hairSpaImg from "@/assets/hairspa.png";
import keratinImg from "@/assets/Lissage_Bresilien-767x575@2x.jpg";
import { Check, ChevronDown, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const slugToKey: Record<string, string> = {
  massages: "massages",
  "facial-treatments": "facials",
  "hair-services": "hair",
  "manicure-nails": "nails",
  "beauty-treatments": "beauty",
  "drainage-lymphatique": "drainage",
  "extensions-cils": "lashes",
  "maquillage-semi-permanent": "semipermanent",
  "gommages-rituels-corps": "bodyTreatments",
  "bronzage-bio": "tanning",
  "extensions-cheveux": "extensions",
  "botox-cheveux": "botoxHair",
  "hair-spa": "hairSpa",
  "lissage-bresilien-keratine": "keratinStraightening",
};

const slugToImage: Record<string, string> = {
  massages: massageImg,
  "facial-treatments": facialImg,
  "hair-services": hairImg,
  "manicure-nails": manucureImg,
  "beauty-treatments": beautyTreatmentImg,
  "drainage-lymphatique": drainageImg,
  "extensions-cils": eyelashImg,
  "maquillage-semi-permanent": realLevresImg,
  "gommages-rituels-corps": bodyScrubImg,
  "bronzage-bio": bronzageBioImg,
  "extensions-cheveux": extensionsImg,
  "botox-cheveux": botoxHairImg,
  "hair-spa": hairSpaImg,
  "lissage-bresilien-keratine": keratinImg,
};

// Hair-related service slugs for cross-linking
const hairServiceSlugs = [
  "hair-services",
  "extensions-cheveux",
  "botox-cheveux",
  "hair-spa",
  "lissage-bresilien-keratine",
];

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-foreground text-sm font-medium pr-4">{question}</span>
        <ChevronDown
          size={18}
          className={`text-primary shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96 pb-5" : "max-h-0"}`}
      >
        <p className="text-muted-foreground text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLocale();

  const key = slug ? slugToKey[slug] : null;
  const image = slug ? slugToImage[slug] : null;

  if (!key || !image) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">{t.common.notFound}</p>
      </div>
    );
  }

  const service = t.services[key as keyof typeof t.services] as {
    title: string;
    subtitle: string;
    description: string;
    benefits: string[];
    treatments: string[];
    faq: Array<{ q: string; a: string }>;
  };

  const faqItems = service.faq || [];
  const faqLeft = faqItems.filter((_, i) => i % 2 === 0);
  const faqRight = faqItems.filter((_, i) => i % 2 === 1);

  return (
    <main>
      <Helmet>
        <title>{`${service.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={service.description} />
        <meta property="og:title" content={`${service.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={service.description} />
        <link rel="canonical" href={`${SITE_URL}/services/${slug}`} />
        {faqItems.length > 0 && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.a,
                },
              })),
            })}
          </script>
        )}
      </Helmet>
      <PageHero
        title={service.title}
        subtitle={service.subtitle}
        image={image}
        ctaText={t.services.bookNow}
        ctaLink="/reservation"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.services.label}</p>
                <h2 className="font-heading text-3xl gold-gradient-text mb-6">{service.title}</h2>
                <div className="gold-separator !mx-0 mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-8">{service.description}</p>
                <h3 className="font-heading text-xl text-foreground mb-4">{t.services.benefits}</h3>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3">
                      <Check size={16} className="text-primary shrink-0" />
                      <span className="text-muted-foreground text-sm">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="bg-secondary p-8 border border-border">
                  <h3 className="font-heading text-xl text-foreground mb-6">{t.services.treatments}</h3>
                  <div className="gold-separator !mx-0 !w-12 mb-6" />
                  <ul className="space-y-4">
                    {service.treatments.map((tr) => (
                      <li key={tr} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                        <span className="text-foreground text-sm">{tr}</span>
                      </li>
                    ))}
                  </ul>
                  <LocalizedLink
                    to="/reservation"
                    className="block mt-8 w-full text-center px-8 py-4 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                  >
                    {t.services.bookNow}
                  </LocalizedLink>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* FAQ Section - Single block, 2 columns */}
      {faqItems.length > 0 && (
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-6">
            <SectionReveal>
              <div className="max-w-6xl mx-auto">
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4 text-center">FAQ</p>
                <h2 className="font-heading text-2xl md:text-3xl gold-gradient-text mb-4 text-center">
                  {service.title} — {t.services.faqTitle}
                </h2>
                <div className="gold-separator mb-10" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
                  <div>
                    {faqLeft.map((item, i) => (
                      <FaqItem key={i} question={item.q} answer={item.a} />
                    ))}
                  </div>
                  <div>
                    {faqRight.map((item, i) => (
                      <FaqItem key={i} question={item.q} answer={item.a} />
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>
      )}

      {/* Related Hair Services */}
      {slug && hairServiceSlugs.includes(slug) && (() => {
        const relatedSlugs = hairServiceSlugs.filter((s) => s !== slug);
        return (
          <section className="py-16 bg-background">
            <div className="container mx-auto px-6">
              <SectionReveal>
                <div className="max-w-4xl mx-auto">
                  <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4 text-center">
                    {t.services.relatedServices}
                  </p>
                  <h2 className="font-heading text-2xl gold-gradient-text mb-4 text-center">
                    {t.services.hair.title}
                  </h2>
                  <div className="gold-separator mb-10" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedSlugs.map((relSlug) => {
                      const relKey = slugToKey[relSlug] as keyof typeof t.services;
                      const relService = t.services[relKey] as { title: string; subtitle: string };
                      return (
                        <LocalizedLink
                          key={relSlug}
                          to={`/services/${relSlug}`}
                          className="group flex items-center justify-between p-5 border border-border hover:border-primary/50 bg-secondary transition-all duration-300"
                        >
                          <div>
                            <h4 className="text-foreground text-sm font-medium group-hover:text-primary transition-colors">
                              {relService.title}
                            </h4>
                            <p className="text-muted-foreground text-xs mt-1">{relService.subtitle}</p>
                          </div>
                          <ArrowRight size={16} className="text-primary shrink-0 ml-3 group-hover:translate-x-1 transition-transform" />
                        </LocalizedLink>
                      );
                    })}
                  </div>
                </div>
              </SectionReveal>
            </div>
          </section>
        );
      })()}

      {/* CTA after FAQ */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-heading text-2xl gold-gradient-text mb-4">
                {t.common.bookAppointment}
              </h3>
              <div className="gold-separator mb-6" />
              <LocalizedLink
                to="/reservation"
                className="inline-block px-10 py-4 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {t.services.bookNow}
              </LocalizedLink>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetail;
