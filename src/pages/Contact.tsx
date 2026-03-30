import { useState, useRef, FormEvent } from "react";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { MapPin, Clock, Navigation, Phone, Send, CheckCircle, AlertCircle, Car, ParkingCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/i18n";
import { BUSINESS_PHONE, BUSINESS_PHONE_HREF, BUSINESS_ADDRESS, SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";

const Contact = () => {
  const { t } = useLocale();
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const loadTimeRef = useRef(Date.now());

  return (
    <main>
      <Helmet>
        <title>{`${t.contact.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.contact.subtitle} />
        <meta property="og:title" content={`${t.contact.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.contact.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/contact`} />
      </Helmet>
      {/* Hero Logo */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08)_0%,transparent_60%)]" />
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="gold-separator mb-10" />
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-[0.3em] gold-gradient-text font-semibold mb-2">
              ZARA ZAOTYA
            </h1>
            <p className="text-lg md:text-2xl tracking-[0.6em] text-primary/80 uppercase font-light mb-10">
              Beauté
            </p>
            <div className="gold-separator mb-10" />
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed font-light max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">{t.contact.label}</p>
                <h2 className="font-heading text-3xl gold-gradient-text mb-6">{t.contact.heading}</h2>
                <div className="gold-separator !mx-0 mb-8" />

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <MapPin size={20} className="text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-heading text-lg text-foreground mb-1">{t.contact.address}</h3>
                      <p className="text-muted-foreground">
                        {BUSINESS_ADDRESS.street}<br />{BUSINESS_ADDRESS.postalCode} {BUSINESS_ADDRESS.city}, {BUSINESS_ADDRESS.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone size={20} className="text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-heading text-lg text-foreground mb-1">{t.common.phone}</h3>
                      <a href={BUSINESS_PHONE_HREF} className="text-muted-foreground hover:text-primary transition-colors">
                        {BUSINESS_PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Navigation size={20} className="text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-heading text-lg text-foreground mb-1">{t.contact.location}</h3>
                      <p className="text-muted-foreground">
                        {t.contact.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock size={20} className="text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-heading text-lg text-foreground mb-1">{t.contact.hours}</h3>
                      <div className="text-muted-foreground space-y-2 mt-1">
                        <div className="flex items-center gap-3">
                          <span className="text-sm">{t.contact.lowSeasonLabel}</span>
                          <span className="text-foreground font-medium">{t.contact.lowSeason}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm">{t.contact.highSeasonLabel}</span>
                          <span className="text-foreground font-medium">{t.contact.highSeason}</span>
                        </div>
                        <p className="text-xs text-muted-foreground/70 italic">{t.contact.highSeasonLabel}: {t.contact.seasonNote}</p>
                        <p className="text-sm">{t.contact.sunday}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <LocalizedLink
                  to="/reservation"
                  className="inline-block mt-10 px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.common.bookAppointment}
                </LocalizedLink>
              </div>

              <div className="bg-secondary border border-border overflow-hidden">
                <iframe
                  src="https://maps.google.com/maps?q=Zara+Zaotya+Beaut%C3%A9+1+rue+des+Mimosas+06400+Cannes+France&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zara Zaotya Beauté location"
                />
              </div>
            </div>
          </SectionReveal>

          {/* Parking Section */}
          <SectionReveal>
            <div className="mt-16">
              <div className="flex items-center gap-3 mb-6">
                <Car size={24} className="text-primary" />
                <h2 className="font-heading text-2xl gold-gradient-text">Stationnement</h2>
              </div>

              <div className="bg-secondary/50 border border-border p-6 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin size={18} className="text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-heading text-lg text-foreground mb-2">Stationnement gratuit dans les rues avoisinantes</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      De nombreuses places de parking sont disponibles dans les rues autour du 1 rue des Mimosas.
                      La <strong className="text-foreground">1ère heure est gratuite</strong> sur le stationnement en voirie à Cannes.
                      Idéal pour un soin rapide ou pour déposer vos affaires avant de rejoindre notre institut.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="font-heading text-lg text-foreground mb-4 flex items-center gap-2">
                <ParkingCircle size={18} className="text-primary" />
                Parkings publics à proximité
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: "Parking Saint-Nicolas (EFFIA)",
                    address: "1 Rue de Mimont",
                    distance: "400m · 5 min à pied",
                    price: "~2,50€/h",
                    note: "⭐ Recommandé — Ouvert 24/7, places PMR, paiement CB/NFC",
                    highlight: true,
                  },
                  {
                    name: "Parking Indigo Palais Stéphanie",
                    address: "50 Bd de la Croisette",
                    distance: "600m · 8 min à pied",
                    price: "~3€/h",
                    note: "Dispo temps réel sur l'app Indigo Neo",
                    highlight: false,
                  },
                  {
                    name: "Parking Gray d'Albion",
                    address: "38 Rue des Serbes",
                    distance: "700m · 9 min à pied",
                    price: "~2,80€/h",
                    note: "Au cœur de la Rue d'Antibes",
                    highlight: false,
                  },
                  {
                    name: "Parking Pantiero",
                    address: "Promenade de la Pantiero",
                    distance: "1,1 km · 14 min à pied",
                    price: "Tarif municipal",
                    note: "Près du Vieux Port",
                    highlight: false,
                  },
                  {
                    name: "Parking Lamy",
                    address: "121 Rue d'Antibes",
                    distance: "1,2 km · 15 min à pied",
                    price: "Tarif municipal",
                    note: "⭐ 4.1/5 — Bien noté",
                    highlight: false,
                  },
                ].map((parking) => (
                  <div
                    key={parking.name}
                    className={`border p-4 ${
                      parking.highlight
                        ? "border-primary/50 bg-primary/5"
                        : "border-border bg-secondary/30"
                    }`}
                  >
                    <h4 className="font-heading text-sm text-foreground mb-1">{parking.name}</h4>
                    <p className="text-muted-foreground text-xs mb-2">{parking.address}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-primary font-medium">{parking.distance}</span>
                      <span className="text-foreground">{parking.price}</span>
                    </div>
                    <p className="text-muted-foreground text-xs mt-2 italic">{parking.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-6 max-w-2xl">
          <SectionReveal>
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl gold-gradient-text mb-4">{t.contact.formTitle}</h2>
              <div className="gold-separator mb-6" />
            </div>

            <AnimatePresence mode="wait">
              {formStatus === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 px-6 border border-primary/30 bg-primary/5"
                >
                  <CheckCircle size={48} className="text-primary mx-auto mb-4" />
                  <p className="text-foreground text-lg">{t.contact.formSuccess}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={async (e: FormEvent) => {
                    e.preventDefault();
                    const form = formRef.current;
                    if (!form) return;

                    // Anti-spam: honeypot field
                    const honeypot = (form.elements.namedItem("website") as HTMLInputElement)?.value;
                    if (honeypot) return;

                    // Anti-spam: minimum 3 seconds on page
                    if (Date.now() - loadTimeRef.current < 3000) return;

                    setFormStatus("sending");

                    const formData = new FormData(form);
                    try {
                      const response = await fetch("https://formspree.io/f/mlgplvkk", {
                        method: "POST",
                        body: formData,
                        headers: { Accept: "application/json" },
                      });
                      if (response.ok) {
                        setFormStatus("success");
                      } else {
                        setFormStatus("error");
                      }
                    } catch {
                      setFormStatus("error");
                    }
                  }}
                  className="space-y-6"
                >
                  {/* Honeypot - hidden from users, visible to bots */}
                  <div className="absolute opacity-0 -z-10" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input type="text" name="website" id="website" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                        {t.contact.formName} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        minLength={2}
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder={t.contact.formName}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                        {t.contact.formEmail} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder={t.contact.formEmail}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                        {t.contact.formPhone}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder={t.contact.formPhone}
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                        {t.contact.formSubject} *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="">{t.contact.formSubject}</option>
                        <option value="general">{t.contact.formSubjects.general}</option>
                        <option value="booking">{t.contact.formSubjects.booking}</option>
                        <option value="spa">{t.contact.formSubjects.spa}</option>
                        <option value="events">{t.contact.formSubjects.events}</option>
                        <option value="vip">{t.contact.formSubjects.vip}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs tracking-[0.15em] uppercase text-muted-foreground mb-2">
                      {t.contact.formMessage} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      rows={6}
                      className="w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors resize-none"
                      placeholder={t.contact.formMessage}
                    />
                  </div>

                  {formStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-3 text-red-400 text-sm border border-red-400/30 bg-red-400/5 px-4 py-3"
                    >
                      <AlertCircle size={18} />
                      <span>{t.contact.formError}</span>
                    </motion.div>
                  )}

                  <div className="text-center">
                    <button
                      type="submit"
                      disabled={formStatus === "sending"}
                      className="inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      <Send size={14} />
                      {formStatus === "sending" ? "..." : t.contact.formSend}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default Contact;
