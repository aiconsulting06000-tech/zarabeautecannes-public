import { Helmet } from "react-helmet-async";
import { useLocale } from "@/i18n";
import { SITE_URL } from "@/lib/constants";
import { useEffect, useRef } from "react";

const PLANITY_KEY = "-O7dZfVRJzl7u2R1_eAi";

const GiftCard = () => {
  const { t } = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Set up Planity config with gift voucher mode
    (window as any).planity = {
      key: PLANITY_KEY,
      primaryColor: "#C8A55A",
      container: containerRef.current,
      options: { giftVoucher: true },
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

    // Observer pour cliquer sur "Offrir" et cacher "Prendre un RDV" + "Mon Compte"
    const observer = new MutationObserver(() => {
      const container = document.getElementById("planitywl");
      if (!container) return;
      const buttons = container.querySelectorAll("button");
      buttons.forEach((btn) => {
        const text = btn.textContent?.trim();
        if (text === "Prendre un RDV" || text === "Mon Compte") {
          (btn as HTMLElement).style.display = "none";
        }
        if (text === "Offrir" && btn.classList.contains("button-module_secondary-EQMHU")) {
          btn.click();
          observer.disconnect();
        }
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      document.body.removeChild(polyfills);
      document.body.removeChild(app);
      delete (window as any).planity;
    };
  }, []);

  return (
    <main>
      <Helmet>
        <title>{`${t.giftCard.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.giftCard.description} />
        <link rel="canonical" href={`${SITE_URL}/carte-cadeau`} />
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

          /* Cacher la barre nav Planity (les boutons sont gérés par JS) */
          .planity-widget-nav {
            visibility: hidden !important;
            height: 0 !important;
            overflow: hidden !important;
          }
        `}</style>
      </Helmet>
      <section className="pt-36 pb-16 bg-background min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
              {t.giftCard.title}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-4">
              {t.giftCard.subtitle}
            </h1>
            <div className="gold-separator" />
            <p className="text-muted-foreground max-w-2xl mx-auto mt-6">
              {t.giftCard.description}
            </p>
          </div>
        </div>
        <div className="w-full px-4">
          <div ref={containerRef} id="planity-container" />
        </div>
      </section>
    </main>
  );
};

export default GiftCard;
