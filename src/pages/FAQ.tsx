import { useState } from "react";
import { useLocale } from "@/i18n";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { ChevronDown, MapPin, Sparkles, Droplets, CalendarCheck, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heroImg from "@/assets/hero-spa.jpg";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

type FaqCategory = "all" | "general" | "services" | "spa" | "booking" | "location";

const categoryKeys: FaqCategory[] = ["all", "general", "services", "spa", "booking", "location"];

const categoryIcons: Record<Exclude<FaqCategory, "all">, typeof MapPin> = {
  general: Sparkles,
  services: Sparkles,
  spa: Droplets,
  booking: CalendarCheck,
  location: Navigation,
};

const FAQ = () => {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openId, setOpenId] = useState<number | null>(null);

  const faqItems = t.faq.items || [];

  const filteredFaqs =
    activeCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <main>
      <Helmet>
        <title>{`${t.faq.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.faq.subtitle} />
        <meta property="og:title" content={`${t.faq.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.faq.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/faq`} />
      </Helmet>
      <PageHero
        title={t.faq.title}
        subtitle={t.faq.subtitle}
        image={heroImg}
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Category Filters */}
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categoryKeys.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenId(null);
                  }}
                  className={`px-6 py-2.5 text-xs tracking-[0.2em] uppercase border transition-all duration-300 ${
                    activeCategory === cat
                      ? "gold-gradient-bg text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {t.faq.categories[cat]}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {filteredFaqs.map((item, i) => {
                  const isOpen = openId === i;
                  const Icon = categoryIcons[item.category as Exclude<FaqCategory, "all">] || Sparkles;

                  return (
                    <SectionReveal key={`${activeCategory}-${i}`} delay={i * 0.05}>
                      <div className="border border-border bg-secondary overflow-hidden">
                        <button
                          onClick={() => toggleFaq(i)}
                          className="w-full flex items-center justify-between gap-4 p-6 text-left transition-colors duration-300 hover:bg-secondary/80"
                          aria-expanded={isOpen}
                        >
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-border">
                              <Icon size={16} className="text-primary" />
                            </div>
                            <h3 className="font-heading text-sm md:text-base text-foreground leading-snug">
                              {item.question}
                            </h3>
                          </div>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="shrink-0"
                          >
                            <ChevronDown size={18} className="text-primary" />
                          </motion.div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 pt-0">
                                <div className="pl-14">
                                  <div className="gold-separator !mx-0 !w-8 mb-4" />
                                  <p className="text-muted-foreground text-sm leading-relaxed">
                                    {item.answer}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </SectionReveal>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Contact CTA */}
          <SectionReveal>
            <div className="text-center mt-20 max-w-xl mx-auto">
              <div className="gold-separator mb-8" />
              <h3 className="font-heading text-2xl gold-gradient-text mb-4">
                {t.faq.stillHaveQuestions}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                {t.faq.stillHaveQuestionsDesc}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-block px-10 py-4 text-xs tracking-[0.3em] uppercase border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  {t.nav.contact}
                </a>
                <LocalizedLink
                  to="/reservation"
                  className="inline-block px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.common.bookAppointment}
                </LocalizedLink>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default FAQ;
