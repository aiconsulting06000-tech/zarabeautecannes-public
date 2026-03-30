import { Helmet } from "react-helmet-async";
import { useLocale } from "@/i18n";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { SITE_URL, BUSINESS_NAME, BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_EMAIL } from "@/lib/constants";

const MentionsLegales = () => {
  const { locale } = useLocale();

  const content = {
    fr: {
      title: "Mentions Légales",
      subtitle: "Informations légales relatives au site zarabeautecannes.com",
      editor: "Éditeur du site",
      companyName: `${BUSINESS_NAME}`,
      companyForm: "Forme juridique : SARL",
      rcs: "Immatriculée au RCS de Cannes sous le numéro 933 363 475",
      address: `Siège social : ${BUSINESS_ADDRESS.full}`,
      phone: `Téléphone : ${BUSINESS_PHONE}`,
      email: `Email : ${BUSINESS_EMAIL}`,
      director: "Directeur de la publication",
      directorName: "Zara Zaotya, gérante",
      hosting: "Hébergement",
      hostingInfo: "Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. Site web : vercel.com",
      intellectual: "Propriété intellectuelle",
      intellectualText: "L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, sons, logiciels, etc.) est la propriété exclusive de Zara Zaotya Beauté SARL ou de ses partenaires et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle. Toute reproduction, représentation, modification, publication, transmission ou dénaturation, totale ou partielle, du site ou de son contenu, par quelque procédé que ce soit, et sur quelque support que ce soit, est interdite sans l'autorisation écrite préalable de Zara Zaotya Beauté SARL.",
      photos: "Crédits photographiques",
      photosText: "Les photographies et vidéos présentes sur ce site sont la propriété de Zara Zaotya Beauté SARL. Toute utilisation, reproduction ou diffusion sans autorisation écrite est strictement interdite.",
      liability: "Limitation de responsabilité",
      liabilityText: "Zara Zaotya Beauté SARL s'efforce d'assurer au mieux l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, Zara Zaotya Beauté SARL ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site. En conséquence, Zara Zaotya Beauté SARL décline toute responsabilité pour les éventuelles imprécisions, inexactitudes ou omissions portant sur des informations disponibles sur ce site.",
      cookies: "Cookies",
      cookiesText: "Ce site utilise des cookies essentiels au fonctionnement du site. Pour plus d'informations sur notre utilisation des cookies et la gestion de vos données personnelles, veuillez consulter notre Politique de Confidentialité.",
      applicable: "Droit applicable",
      applicableText: "Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux français seront seuls compétents.",
      lastUpdate: "Dernière mise à jour : Mars 2026",
    },
    en: {
      title: "Legal Notice",
      subtitle: "Legal information about the zarabeautecannes.com website",
      editor: "Website Publisher",
      companyName: `${BUSINESS_NAME}`,
      companyForm: "Legal form: SARL (Limited Liability Company)",
      rcs: "Registered with the RCS of Cannes under number 933 363 475",
      address: `Registered office: ${BUSINESS_ADDRESS.full}`,
      phone: `Phone: ${BUSINESS_PHONE}`,
      email: `Email: ${BUSINESS_EMAIL}`,
      director: "Publication Director",
      directorName: "Zara Zaotya, Manager",
      hosting: "Hosting",
      hostingInfo: "This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. Website: vercel.com",
      intellectual: "Intellectual Property",
      intellectualText: "All content on this website (texts, images, videos, logos, icons, sounds, software, etc.) is the exclusive property of Zara Zaotya Beauté SARL or its partners and is protected by French and international intellectual property laws. Any reproduction, representation, modification, publication, transmission or distortion, in whole or in part, of the website or its content, by any means and on any medium, is prohibited without the prior written authorization of Zara Zaotya Beauté SARL.",
      photos: "Photo Credits",
      photosText: "The photographs and videos on this website are the property of Zara Zaotya Beauté SARL. Any use, reproduction or distribution without written authorization is strictly prohibited.",
      liability: "Limitation of Liability",
      liabilityText: "Zara Zaotya Beauté SARL endeavors to ensure the accuracy and updating of information published on this website. However, Zara Zaotya Beauté SARL cannot guarantee the accuracy, precision or completeness of information made available on this website.",
      cookies: "Cookies",
      cookiesText: "This website uses essential cookies for the operation of the site. For more information about our use of cookies and the management of your personal data, please consult our Privacy Policy.",
      applicable: "Applicable Law",
      applicableText: "These legal notices are subject to French law. In case of dispute, French courts shall have sole jurisdiction.",
      lastUpdate: "Last updated: March 2026",
    },
  };

  const t = content[locale as keyof typeof content] || content.fr;

  return (
    <main>
      <Helmet>
        <title>{`${t.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/mentions-legales`} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <PageHero title={t.title} subtitle={t.subtitle} />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionReveal>
            <div className="space-y-12">
              {/* Éditeur */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.editor}</h2>
                <div className="text-muted-foreground text-sm leading-relaxed space-y-1">
                  <p className="font-semibold text-foreground">{t.companyName}</p>
                  <p>{t.companyForm}</p>
                  <p>{t.rcs}</p>
                  <p>{t.address}</p>
                  <p>{t.phone}</p>
                  <p>{t.email}</p>
                </div>
              </div>

              {/* Directeur */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.director}</h2>
                <p className="text-muted-foreground text-sm">{t.directorName}</p>
              </div>

              {/* Hébergement */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.hosting}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.hostingInfo}</p>
              </div>

              {/* Propriété intellectuelle */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.intellectual}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.intellectualText}</p>
              </div>

              {/* Crédits photos */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.photos}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.photosText}</p>
              </div>

              {/* Responsabilité */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.liability}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.liabilityText}</p>
              </div>

              {/* Cookies */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.cookies}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.cookiesText}</p>
              </div>

              {/* Droit applicable */}
              <div>
                <h2 className="font-heading text-xl text-primary mb-4">{t.applicable}</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.applicableText}</p>
              </div>

              <p className="text-muted-foreground/60 text-xs italic">{t.lastUpdate}</p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default MentionsLegales;
