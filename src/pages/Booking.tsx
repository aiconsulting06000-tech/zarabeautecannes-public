import { Helmet } from "react-helmet-async";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import PlanityGuide from "@/components/PlanityGuide";
import { useEffect, useRef, useState } from "react";

const PLANITY_KEY = "-O7dZfVRJzl7u2R1_eAi";

const Booking = () => {
  const { t, locale } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Set up Planity config
    (window as any).planity = {
      key: PLANITY_KEY,
      primaryColor: "#C8A55A",
      container: containerRef.current,
      options: {},
    };

    // Load Planity scripts
    const polyfills = document.createElement("script");
    polyfills.src =
      "https://d2skjte8udjqxw.cloudfront.net/widget/production/2/polyfills.latest.js";
    polyfills.async = true;
    document.body.appendChild(polyfills);

    const app = document.createElement("script");
    app.src =
      "https://d2skjte8udjqxw.cloudfront.net/widget/production/2/app.latest.js";
    app.async = true;
    document.body.appendChild(app);

    return () => {
      // Cleanup scripts on unmount
      document.body.removeChild(polyfills);
      document.body.removeChild(app);
      delete (window as any).planity;
    };
  }, []);

  return (
    <main>
      <Helmet>
        <title>{`${t.common.bookAppointment} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.footer.description} />
        <link rel="canonical" href={`${SITE_URL}/reservation`} />
        <style>{`
          /* TOUT Planity : fond 100% noir + texte blanc */
          #planitywl,
          #planitywl *:not(button),
          #planity-container {
            background-color: #0d0d0d !important;
            border-color: #2a2a2a !important;
            color: #ffffff !important;
          }

          /* Titres en doré */
          #planitywl h1, #planitywl h2, #planitywl h3, #planitywl h4 {
            color: #C8A55A !important;
          }

          /* Boutons dorés — propres, sans bordure */
          #planitywl button,
          #planitywl button *,
          .planity-gift-voucher-button-choose {
            background-color: #C8A55A !important;
            color: #0d0d0d !important;
            border: 0 !important;
            border-width: 0 !important;
            border-color: #C8A55A !important;
            outline: none !important;
            box-shadow: none !important;
            border-radius: 6px !important;
            font-weight: 600 !important;
          }

          /* Liens en doré */
          #planitywl a { color: #C8A55A !important; }

          /* Inputs fond gris foncé */
          #planitywl input, #planitywl select, #planitywl textarea {
            background-color: #1a1a1a !important;
            color: #ffffff !important;
            border-color: #333 !important;
          }
        `}</style>
      </Helmet>
      <section className="pt-36 pb-16 bg-background min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
              {t.topBar.booking}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-4">
              {t.common.bookAppointment}
            </h1>
            <div className="gold-separator" />
          </div>

          {/* Translation guide toggle */}
          <div className="max-w-2xl mx-auto mb-6">
            <button
              onClick={() => setGuideOpen(!guideOpen)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-secondary border border-border rounded text-xs tracking-[0.15em] uppercase text-primary hover:bg-secondary/80 transition-colors"
            >
              <span>{guideOpen ? "−" : "+"}</span>
              <span>
                {locale === "fr" ? "Guide des prestations (traduction)" :
                 locale === "en" ? "Service translation guide" :
                 locale === "it" ? "Guida alla traduzione dei servizi" :
                 locale === "ar" ? "دليل ترجمة الخدمات" :
                 locale === "ru" ? "Справочник перевода услуг" :
                 "服务翻译指南"}
              </span>
            </button>
          </div>

          <PlanityGuide isOpen={guideOpen} />
        </div>
        <div className="w-full px-4">
          <div ref={containerRef} id="planity-container" />
        </div>
      </section>
    </main>
  );
};

export default Booking;
