import LocalizedLink from "@/components/LocalizedLink";
import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import { useLocale } from "@/i18n";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF, BUSINESS_ADDRESS, SOCIAL_LINKS } from "@/lib/constants";

const FacebookIcon = ({ size = 16, className = "" }: { size?: number; className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LuxuryFooter = () => {
  const { t, locale } = useLocale();

  const serviceLinks = [
    { label: t.services.massages.title, path: "/services/massages" },
    { label: t.services.facials.title, path: "/services/facial-treatments" },
    { label: t.services.hair.title, path: "/services/hair-services" },
    { label: t.services.nails.title, path: "/services/manicure-nails" },
    { label: t.services.beauty.title, path: "/services/beauty-treatments" },
    { label: t.services.drainage.title, path: "/services/drainage-lymphatique" },
    { label: t.services.lashes.title, path: "/services/extensions-cils" },
    { label: t.services.semipermanent.title, path: "/services/maquillage-semi-permanent" },
    { label: t.services.bodyTreatments.title, path: "/services/gommages-rituels-corps" },
    { label: t.services.tanning.title, path: "/services/bronzage-bio" },
    { label: t.services.extensions.title, path: "/services/extensions-cheveux" },
    { label: t.services.botoxHair.title, path: "/services/botox-cheveux" },
    { label: t.services.hairSpa.title, path: "/services/hair-spa" },
    { label: t.services.keratinStraightening.title, path: "/services/lissage-bresilien-keratine" },
    { label: t.spa.title, path: "/spa" },
    { label: t.privateSpa.title, path: "/private-spa" },
    { label: t.giftCard.bannerTitle, path: "/carte-cadeau" },
  ];

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl tracking-[0.3em] gold-gradient-text font-semibold mb-2">
              ZARA ZAOTYA
            </h3>
            <p className="text-[10px] tracking-[0.5em] text-gold-light uppercase mb-6">
              {t.hero.tagline}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] text-primary uppercase mb-6">
              {t.footer.quickLinks}
            </h4>
            <div className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <LocalizedLink
                  key={link.path}
                  to={link.path}
                  className="text-muted-foreground text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </LocalizedLink>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] text-primary uppercase mb-6">
              {t.footer.contactInfo}
            </h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="text-muted-foreground text-sm">
                  {BUSINESS_ADDRESS.street}<br />{BUSINESS_ADDRESS.postalCode} {BUSINESS_ADDRESS.city}, {BUSINESS_ADDRESS.country}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary shrink-0" />
                <a href={BUSINESS_PHONE_HREF} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  {BUSINESS_PHONE}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-primary mt-0.5 shrink-0" />
                <div className="text-muted-foreground text-sm space-y-1">
                  <div className="flex justify-between gap-4">
                    <span>{t.contact.lowSeasonLabel}</span>
                    <span className="text-foreground font-medium">{t.contact.lowSeason}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>{t.contact.highSeasonLabel}</span>
                    <span className="text-foreground font-medium">{t.contact.highSeason}</span>
                  </div>
                  <p className="text-xs text-muted-foreground/70 italic">{t.contact.highSeasonLabel}: {t.contact.seasonNote}</p>
                  <p>{t.footer.sunday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Book */}
          <div>
            <h4 className="font-heading text-sm tracking-[0.2em] text-primary uppercase mb-6">
              {t.footer.reservation}
            </h4>
            <p className="text-muted-foreground text-sm mb-6">
              {t.footer.tagline}
            </p>
            <LocalizedLink
              to="/reservation"
              className="inline-block px-8 py-3 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              {t.nav.bookNow}
            </LocalizedLink>
          </div>
        </div>

        <div className="gold-separator-wide mt-16 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs tracking-wider">
            © {new Date().getFullYear()} Zara Zaotya Beauté SARL — RCS Cannes 933 363 475. {t.footer.rights}
          </p>
          <div className="flex items-center gap-4">
            <LocalizedLink to="/mentions-legales" className="text-muted-foreground text-xs hover:text-primary transition-colors">
              {locale === "en" ? "Legal Notice" : "Mentions Légales"}
            </LocalizedLink>
            <span className="text-muted-foreground/30">|</span>
            <LocalizedLink to="/politique-confidentialite" className="text-muted-foreground text-xs hover:text-primary transition-colors">
              {locale === "en" ? "Privacy Policy" : "Politique de Confidentialité"}
            </LocalizedLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default LuxuryFooter;
