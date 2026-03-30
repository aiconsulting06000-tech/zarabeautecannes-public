import { Helmet } from "react-helmet-async";
import { useLocale } from "@/i18n";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { SITE_URL, BUSINESS_NAME, BUSINESS_ADDRESS, BUSINESS_PHONE, BUSINESS_EMAIL } from "@/lib/constants";

const PolitiqueConfidentialite = () => {
  const { locale } = useLocale();

  const content = {
    fr: {
      title: "Politique de Confidentialité",
      subtitle: "Protection de vos données personnelles conformément au RGPD",
      intro: `${BUSINESS_NAME} SARL (ci-après « nous », « notre » ou « l'institut »), immatriculée au RCS de Cannes sous le numéro 933 363 475, s'engage à protéger la vie privée et les données personnelles de ses clients et utilisateurs de son site internet zarabeautecannes.com, conformément au Règlement Général sur la Protection des Données (RGPD – Règlement UE 2016/679) et à la Loi Informatique et Libertés modifiée.`,
      sections: [
        {
          title: "1. Responsable du traitement",
          text: `Le responsable du traitement des données personnelles est :\n\n${BUSINESS_NAME} SARL\n${BUSINESS_ADDRESS.full}\nTéléphone : ${BUSINESS_PHONE}\nEmail : ${BUSINESS_EMAIL}`,
        },
        {
          title: "2. Données collectées",
          text: "Dans le cadre de notre activité et de l'utilisation de notre site internet, nous pouvons être amenés à collecter les données personnelles suivantes :\n\n• Données d'identification : nom, prénom\n• Données de contact : adresse email, numéro de téléphone\n• Données de réservation : date et heure de rendez-vous, services sélectionnés\n• Données de navigation : cookies essentiels, pages consultées\n• Données de correspondance : contenu des messages envoyés via le formulaire de contact",
        },
        {
          title: "3. Finalités du traitement",
          text: "Vos données personnelles sont traitées pour les finalités suivantes :\n\n• Gestion des prises de rendez-vous et des réservations (via Planity)\n• Réponse à vos demandes via le formulaire de contact (via Formspree)\n• Communication d'informations relatives à nos services\n• Amélioration de notre site internet et de l'expérience utilisateur\n• Respect de nos obligations légales et réglementaires",
        },
        {
          title: "4. Base légale du traitement",
          text: "Le traitement de vos données personnelles repose sur :\n\n• Votre consentement (formulaire de contact, cookies non essentiels)\n• L'exécution d'un contrat ou de mesures précontractuelles (réservation de soins)\n• Notre intérêt légitime (amélioration de nos services, sécurité du site)\n• Le respect d'obligations légales (facturation, obligations comptables)",
        },
        {
          title: "5. Destinataires des données",
          text: "Vos données personnelles peuvent être transmises aux destinataires suivants :\n\n• Notre personnel habilité (esthéticiennes, personnel d'accueil)\n• Planity : notre plateforme de réservation en ligne\n• Formspree : service de gestion du formulaire de contact\n• Vercel : hébergeur de notre site internet\n• Les autorités compétentes en cas d'obligation légale\n\nNous ne vendons ni ne louons jamais vos données personnelles à des tiers.",
        },
        {
          title: "6. Durée de conservation",
          text: "Vos données personnelles sont conservées pendant les durées suivantes :\n\n• Données clients : 3 ans à compter de la dernière prestation\n• Données de contact (formulaire) : 1 an à compter de la réception\n• Données de navigation (cookies) : 13 mois maximum\n• Données de facturation : 10 ans (obligation légale comptable)",
        },
        {
          title: "7. Vos droits",
          text: `Conformément au RGPD, vous disposez des droits suivants sur vos données personnelles :\n\n• Droit d'accès : obtenir la confirmation que vos données sont traitées et en recevoir une copie\n• Droit de rectification : corriger des données inexactes ou incomplètes\n• Droit à l'effacement : demander la suppression de vos données (« droit à l'oubli »)\n• Droit à la limitation du traitement : suspendre temporairement le traitement\n• Droit à la portabilité : recevoir vos données dans un format structuré\n• Droit d'opposition : vous opposer au traitement de vos données\n• Droit de retirer votre consentement à tout moment\n\nPour exercer ces droits, contactez-nous à :\nEmail : ${BUSINESS_EMAIL}\nTéléphone : ${BUSINESS_PHONE}\nAdresse : ${BUSINESS_ADDRESS.full}\n\nVous disposez également du droit d'introduire une réclamation auprès de la CNIL (Commission Nationale de l'Informatique et des Libertés) : www.cnil.fr`,
        },
        {
          title: "8. Cookies",
          text: "Notre site utilise exclusivement des cookies essentiels nécessaires au bon fonctionnement du site (préférences de langue, session). Ces cookies ne nécessitent pas votre consentement préalable conformément à la réglementation en vigueur.\n\nNous n'utilisons pas de cookies publicitaires ni de cookies de suivi tiers.",
        },
        {
          title: "9. Sécurité des données",
          text: "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction. Notre site utilise le protocole HTTPS pour sécuriser les échanges de données.",
        },
        {
          title: "10. Transferts internationaux",
          text: "Certains de nos sous-traitants (Vercel, Formspree) peuvent être situés en dehors de l'Union Européenne, notamment aux États-Unis. Dans ce cas, des garanties appropriées sont mises en place (clauses contractuelles types de la Commission européenne) pour assurer un niveau de protection adéquat de vos données.",
        },
        {
          title: "11. Modification de la politique",
          text: "Nous nous réservons le droit de modifier la présente politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec la date de mise à jour. Nous vous encourageons à consulter régulièrement cette page.",
        },
      ],
      lastUpdate: "Dernière mise à jour : Mars 2026",
    },
    en: {
      title: "Privacy Policy",
      subtitle: "Protection of your personal data in accordance with the GDPR",
      intro: `${BUSINESS_NAME} SARL (hereinafter "we", "our" or "the institute"), registered with the RCS of Cannes under number 933 363 475, is committed to protecting the privacy and personal data of its clients and users of its website zarabeautecannes.com, in accordance with the General Data Protection Regulation (GDPR – EU Regulation 2016/679) and the amended French Data Protection Act.`,
      sections: [
        {
          title: "1. Data Controller",
          text: `The data controller is:\n\n${BUSINESS_NAME} SARL\n${BUSINESS_ADDRESS.full}\nPhone: ${BUSINESS_PHONE}\nEmail: ${BUSINESS_EMAIL}`,
        },
        {
          title: "2. Data Collected",
          text: "In the course of our business and the use of our website, we may collect the following personal data:\n\n• Identification data: surname, first name\n• Contact data: email address, phone number\n• Booking data: appointment date and time, selected services\n• Browsing data: essential cookies, pages visited\n• Correspondence data: content of messages sent via the contact form",
        },
        {
          title: "3. Purposes of Processing",
          text: "Your personal data is processed for the following purposes:\n\n• Managing appointments and reservations (via Planity)\n• Responding to your enquiries via the contact form (via Formspree)\n• Communicating information about our services\n• Improving our website and user experience\n• Compliance with our legal and regulatory obligations",
        },
        {
          title: "4. Legal Basis",
          text: "The processing of your personal data is based on:\n\n• Your consent (contact form, non-essential cookies)\n• Performance of a contract or pre-contractual measures (treatment bookings)\n• Our legitimate interest (service improvement, website security)\n• Compliance with legal obligations (invoicing, accounting obligations)",
        },
        {
          title: "5. Data Recipients",
          text: "Your personal data may be shared with:\n\n• Our authorised staff (beauticians, reception staff)\n• Planity: our online booking platform\n• Formspree: contact form management service\n• Vercel: our website hosting provider\n• Competent authorities when required by law\n\nWe never sell or rent your personal data to third parties.",
        },
        {
          title: "6. Data Retention",
          text: "Your personal data is retained for the following periods:\n\n• Client data: 3 years from the last service\n• Contact data (form): 1 year from receipt\n• Browsing data (cookies): 13 months maximum\n• Invoicing data: 10 years (legal accounting obligation)",
        },
        {
          title: "7. Your Rights",
          text: `Under the GDPR, you have the following rights:\n\n• Right of access: obtain confirmation and a copy of your data\n• Right to rectification: correct inaccurate or incomplete data\n• Right to erasure: request deletion of your data ("right to be forgotten")\n• Right to restriction: temporarily suspend processing\n• Right to data portability: receive your data in a structured format\n• Right to object: object to the processing of your data\n• Right to withdraw your consent at any time\n\nTo exercise these rights, contact us at:\nEmail: ${BUSINESS_EMAIL}\nPhone: ${BUSINESS_PHONE}\nAddress: ${BUSINESS_ADDRESS.full}\n\nYou also have the right to lodge a complaint with the CNIL (French Data Protection Authority): www.cnil.fr`,
        },
        {
          title: "8. Cookies",
          text: "Our website uses only essential cookies necessary for the proper functioning of the site (language preferences, session). These cookies do not require your prior consent in accordance with current regulations.\n\nWe do not use advertising cookies or third-party tracking cookies.",
        },
        {
          title: "9. Data Security",
          text: "We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure or destruction. Our website uses the HTTPS protocol to secure data exchanges.",
        },
        {
          title: "10. International Transfers",
          text: "Some of our processors (Vercel, Formspree) may be located outside the European Union, particularly in the United States. In such cases, appropriate safeguards are in place (European Commission standard contractual clauses) to ensure an adequate level of protection for your data.",
        },
        {
          title: "11. Policy Changes",
          text: "We reserve the right to modify this privacy policy at any time. Any changes will be published on this page with the update date. We encourage you to check this page regularly.",
        },
      ],
      lastUpdate: "Last updated: March 2026",
    },
  };

  const t = content[locale as keyof typeof content] || content.fr;

  return (
    <main>
      <Helmet>
        <title>{`${t.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/politique-confidentialite`} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <PageHero title={t.title} subtitle={t.subtitle} />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <SectionReveal>
            <div className="space-y-10">
              <p className="text-muted-foreground text-sm leading-relaxed">{t.intro}</p>

              {t.sections.map((section, index) => (
                <div key={index}>
                  <h2 className="font-heading text-xl text-primary mb-4">{section.title}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                    {section.text}
                  </p>
                </div>
              ))}

              <p className="text-muted-foreground/60 text-xs italic">{t.lastUpdate}</p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default PolitiqueConfidentialite;
