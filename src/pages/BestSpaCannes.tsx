import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import heroImg from "@/assets/hero-spa.jpg";
import jacuzziImg from "@/assets/spa-jacuzzi.jpg";
import saunaImg from "@/assets/sauna3.jpeg";
import hammamImg from "@/assets/real-hammam-full.jpg";
import massageImg from "@/assets/hero-spa.jpg";
import facialImg from "@/assets/facial-treatment.jpg";
import hairImg from "@/assets/hair-styling.jpg";
import manicureImg from "@/assets/manicure.jpg";
import privateSpaImg from "@/assets/private-spa.jpg";
import { useLocale } from "@/i18n";
import {
  SITE_URL,
  BUSINESS_PHONE,
  BUSINESS_PHONE_HREF,
} from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";
import {
  Droplets,
  Flame,
  Wind,
  Sparkles,
  MapPin,
  Star,
  Phone,
  Crown,
  Heart,
  Users,
  Calendar,
  ChevronDown,
  ExternalLink,
  Award,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  FAQ Accordion Item                                                 */
/* ------------------------------------------------------------------ */
const FaqItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-secondary/50 transition-colors"
      >
        <span className="font-heading text-base md:text-lg text-foreground pr-4">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`text-primary shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <div className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */
const BestSpaCannes = () => {
  const { t } = useLocale();

  /* ---------- Spa facilities data ---------- */
  const facilities = [
    {
      icon: Flame,
      title: "Sauna Infrarouge",
      image: saunaImg,
      description:
        "Notre sauna infrarouge de dernière génération offre une chaleur douce et pénétrante, idéale pour la détoxification profonde, le soulagement des douleurs musculaires et articulaires, et l'amélioration de la circulation sanguine. Contrairement aux saunas traditionnels, la technologie infrarouge chauffe directement le corps à une température plus confortable (entre 45 °C et 65 °C), ce qui permet des séances plus longues et plus agréables. Les bienfaits incluent l'élimination des toxines par la transpiration, la stimulation du métabolisme, et une relaxation profonde du système nerveux. Recommandé après un massage ou en début de parcours spa pour préparer le corps aux soins.",
    },
    {
      icon: Droplets,
      title: "Jacuzzi Balnéothérapie",
      image: jacuzziImg,
      description:
        "Notre jacuzzi de balnéothérapie est équipé de jets massants positionnés stratégiquement pour cibler les zones de tension : dos, nuque, lombaires et jambes. L'eau chaude à 37 °C combinée à l'hydromassage favorise la décontraction musculaire, stimule la circulation lymphatique et procure un sentiment de bien-être immédiat. La balnéothérapie est reconnue pour ses vertus thérapeutiques : réduction du stress, amélioration de la qualité du sommeil, et atténuation des douleurs chroniques. C'est l'équipement idéal pour débuter votre parcours bien-être dans notre spa à Cannes.",
    },
    {
      icon: Wind,
      title: "Hammam Traditionnel",
      image: hammamImg,
      description:
        "Notre hammam traditionnel, inspiré des rituels de beauté orientaux, offre une expérience de vapeur humide à 45 °C avec une hygrométrie de 100 %. La vapeur d'eau enrichie en huiles essentielles d'eucalyptus ouvre les pores, facilite l'élimination des impuretés cutanées et prépare la peau aux soins du visage et du corps. Le hammam est particulièrement bénéfique pour les voies respiratoires, le relâchement des tensions musculaires, et la purification de l'épiderme. Un rituel ancestral de beauté et de bien-être que nous avons adapté aux standards les plus exigeants du spa moderne.",
    },
    {
      icon: Sparkles,
      title: "Douche Sensorielle",
      image: jacuzziImg,
      description:
        "Notre douche sensorielle multi-jets propose différents programmes d'hydrothérapie : pluie tropicale, brume fraîche, jets tonifiants et cascade relaxante. Chaque programme est conçu pour stimuler les sens et compléter le parcours spa. La chromothérapie intégrée (lumières colorées) et l'aromathérapie ajoutent une dimension supplémentaire à l'expérience. La douche sensorielle est idéale en transition entre les différents espaces du spa, pour rafraîchir le corps après le sauna ou le hammam, et pour revigorer les sens avant un soin.",
    },
  ];

  /* ---------- Treatment categories ---------- */
  const treatments = [
    {
      title: "Massages & Modelages",
      image: massageImg,
      slug: "massages",
      description:
        "Massages relaxants, sportifs, aux pierres chaudes, modelages minceur et drainants. Nos thérapeutes certifiés adaptent chaque massage à vos besoins spécifiques, en utilisant des huiles essentielles de qualité premium.",
    },
    {
      title: "Soins Visage",
      image: facialImg,
      slug: "soins-visage",
      description:
        "Soins hydratants, anti-âge, éclat, peeling, microneedling et LED thérapie. Nos esthéticiennes expertes réalisent un diagnostic de peau personnalisé pour chaque client, avec des protocoles adaptés aux peaux méditerranéennes.",
    },
    {
      title: "Coiffure & Styling",
      image: hairImg,
      slug: "coiffure",
      description:
        "Coupes, colorations, balayages, brushings, coiffures événementielles et soins capillaires. Notre salon intégré au spa offre une expérience beauté complète, du soin du cheveu à la mise en beauté.",
    },
    {
      title: "Manucure & Pédicure",
      image: manicureImg,
      slug: "manucure-pedicure",
      description:
        "Manucure classique, semi-permanent, nail art, pédicure spa et pose de vernis. Des soins des ongles réalisés avec des produits professionnels dans un environnement luxueux et hygiénique.",
    },
    {
      title: "Soins Esthétiques",
      image: facialImg,
      slug: "esthetique",
      description:
        "Épilations, soins du corps, gommages, enveloppements, soins amincissants et raffermissants. Des protocoles complets pour sculpter, tonifier et sublimer votre silhouette.",
    },
  ];

  /* ---------- FAQ data ---------- */
  const faqs = [
    {
      question: "Quel est le meilleur spa à Cannes ?",
      answer:
        "Zara Zaotya Beauté est régulièrement cité parmi les meilleurs spas de Cannes. Situé au 1 rue des Mimosas, à quelques pas de La Croisette, notre institut de beauté et spa de luxe se distingue par la qualité de ses équipements (sauna infrarouge, jacuzzi balnéothérapie, hammam, douche sensorielle), la diversité de ses soins (plus de 80 prestations), et l'expertise de son équipe multilingue. Notre note Google de 4.9/5 témoigne de la satisfaction constante de notre clientèle locale et internationale.",
    },
    {
      question: "Peut-on privatiser le spa à Cannes ?",
      answer:
        "Oui, Zara Zaotya Beauté propose la privatisation complète de son espace spa. Cette option exclusive est idéale pour les couples, les groupes d'amis, les enterrements de vie de jeune fille/garçon, ou les événements VIP. La privatisation inclut l'accès au sauna infrarouge, au jacuzzi, au hammam et à la douche sensorielle, avec possibilité d'ajouter des soins personnalisés, des boissons et un service de conciergerie. Contactez-nous au 09 79 16 86 93 pour organiser votre expérience spa privée.",
    },
    {
      question: "Quels sont les tarifs du spa à Cannes ?",
      answer:
        "Les tarifs de Zara Zaotya Beauté varient selon les prestations choisies. L'accès au parcours spa (sauna, jacuzzi, hammam, douche sensorielle) est proposé en complément de nos soins ou en formule découverte. Les massages débutent à partir de 60 € pour 30 minutes, et nos forfaits spa incluant accès aux installations et soins offrent un excellent rapport qualité-prix. Pour consulter notre carte complète des tarifs et réserver, visitez notre page Planity ou contactez-nous directement.",
    },
    {
      question: "Le spa est-il ouvert le dimanche à Cannes ?",
      answer:
        "OUI, Zara Zaotya Beauté est ouvert le dimanche sur réservation. Nous sommes l'un des rares spas de Cannes à proposer des soins le dimanche, ce qui en fait le choix idéal pour les touristes, les croisiéristes de passage, ou tout simplement pour un moment de détente dominicale. Du lundi au samedi, nous vous accueillons de 9h à 19h en basse saison (11 septembre – 9 mai) et de 9h à 23h en haute saison (10 mai – 10 septembre). Pour le dimanche, nous vous invitons à réserver à l'avance par téléphone au 09 79 16 86 93 ou via Planity.",
    },
    {
      question: "Comment réserver au meilleur spa de Cannes ?",
      answer:
        "La réservation chez Zara Zaotya Beauté est simple et rapide. Vous pouvez réserver en ligne 24h/24 via notre plateforme Planity, par téléphone au 09 79 16 86 93 pendant nos heures d'ouverture, ou directement sur place au 1 rue des Mimosas, 06400 Cannes. Nous recommandons la réservation en ligne pour garantir votre créneau, surtout pendant les périodes de forte affluence (Festival de Cannes, été, fêtes de fin d'année). Notre équipe se tient à votre disposition pour vous orienter vers les soins les plus adaptés à vos besoins.",
    },
  ];

  /* ---------- Hotel partners ---------- */
  const hotelPartners = [
    "Hôtel Martinez",
    "Carlton Cannes",
    "Hôtel Majestic Barrière",
    "Grand Hyatt Cannes Hôtel Martinez",
    "JW Marriott Cannes",
  ];

  return (
    <main>
      {/* ================================================================ */}
      {/*  SEO Helmet                                                       */}
      {/* ================================================================ */}
      <Helmet>
        <title>
          Meilleur Spa à Cannes | Zara Zaotya Beauté - Spa de Luxe Côte d'Azur
        </title>
        <meta
          name="description"
          content="Découvrez le meilleur spa de Cannes : Zara Zaotya Beauté. Spa de luxe avec sauna infrarouge, jacuzzi, hammam, douche sensorielle. Massages, soins visage, spa privatisé. Proche Croisette. Ouvert 7j/7. Réservez au 09 79 16 86 93."
        />
        <meta
          name="keywords"
          content="meilleur spa cannes, best spa cannes, spa cannes, spa luxe cannes, spa côte d'azur, hammam cannes, jacuzzi cannes, sauna cannes, massage cannes, soins beauté cannes, spa privatisé cannes, institut beauté cannes"
        />
        <meta
          property="og:title"
          content="Meilleur Spa à Cannes | Zara Zaotya Beauté"
        />
        <meta
          property="og:description"
          content="Spa de luxe à Cannes avec sauna infrarouge, jacuzzi, hammam, douche sensorielle. Massages, soins visage, spa privatisé. Proche Croisette."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`${SITE_URL}/meilleur-spa-cannes`}
        />
        <link
          rel="canonical"
          href={`${SITE_URL}/meilleur-spa-cannes`}
        />
        {/* FAQ structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          })}
        </script>
      </Helmet>

      {/* ================================================================ */}
      {/*  Hero                                                             */}
      {/* ================================================================ */}
      <PageHero
        title="Meilleur Spa à Cannes"
        subtitle="L'excellence du bien-être sur la Côte d'Azur"
        image={heroImg}
        ctaText={t.services.bookNow}
        ctaLink="/reservation"
      />

      {/* ================================================================ */}
      {/*  Section 1 — Pourquoi Zara Zaotya Beauté                         */}
      {/* ================================================================ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Spa de Luxe à Cannes
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Pourquoi Zara Zaotya Beauté est considéré comme le meilleur spa
                de Cannes
              </h2>
              <div className="gold-separator mb-8" />
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Situé au <strong>1 rue des Mimosas, 06400 Cannes</strong>, à
                  quelques pas de la célèbre <strong>Croisette</strong> et de la{" "}
                  <strong>Rue d'Antibes</strong>, Zara Zaotya Beauté s'est
                  imposé comme la référence du bien-être et de la beauté sur la
                  Côte d'Azur. Considéré comme l'un des meilleurs spas de
                  Cannes, notre institut de beauté et spa de luxe offre une
                  expérience sensorielle complète dans un cadre raffiné et
                  intimiste.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ce qui distingue Zara Zaotya Beauté des autres spas cannois,
                  c'est la combinaison unique d'un{" "}
                  <strong>
                    espace spa complet (sauna infrarouge, jacuzzi
                    balnéothérapie, hammam traditionnel, douche sensorielle)
                  </strong>{" "}
                  avec un{" "}
                  <strong>
                    institut de beauté proposant plus de 80 prestations
                  </strong>{" "}
                  : massages, soins du visage, coiffure, manucure, esthétique
                  complète. Cette polyvalence fait de notre établissement un lieu
                  unique où le bien-être du corps et la beauté se rencontrent.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Notre <strong>équipe multilingue</strong> accueille une
                  clientèle internationale en{" "}
                  <strong>
                    six langues : français, anglais, arabe, russe, italien et
                    chinois
                  </strong>
                  . Cette capacité linguistique exceptionnelle est un atout
                  majeur dans une ville cosmopolite comme Cannes, qui accueille
                  chaque année des millions de visiteurs du monde entier lors
                  d'événements prestigieux.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nous utilisons exclusivement des{" "}
                  <strong>produits professionnels de qualité premium</strong>,
                  sélectionnés pour leur efficacité et leur respect de la peau.
                  Chaque soin est personnalisé en fonction du diagnostic réalisé
                  par nos thérapeutes et esthéticiennes certifiés, garantissant
                  des résultats visibles et durables.
                </p>
              </div>

              <div className="space-y-4">
                <img
                  src={heroImg}
                  alt="Zara Zaotya Beauté - Meilleur spa à Cannes"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Award, label: "Spa Complet" },
                    { icon: Globe, label: "6 Langues" },
                    { icon: ShieldCheck, label: "Produits Premium" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-secondary border border-border p-4 text-center"
                    >
                      <item.icon
                        size={24}
                        className="text-primary mx-auto mb-2"
                      />
                      <p className="text-xs text-muted-foreground tracking-widest uppercase">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 2 — Nos Équipements Spa                                 */}
      {/* ================================================================ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Équipements Haut de Gamme
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Nos Installations Spa
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed">
                Zara Zaotya Beauté dispose d'un espace spa complet et moderne,
                conçu pour offrir un parcours bien-être intégral. Chaque
                installation a été choisie pour ses bienfaits thérapeutiques
                prouvés et son apport à une expérience de relaxation totale. Le
                parcours spa peut être réalisé seul, en couple ou en groupe,
                avant ou après vos soins beauté.
              </p>
            </div>
          </SectionReveal>

          <div className="space-y-24">
            {facilities.map((f, i) => (
              <SectionReveal key={f.title}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
                >
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <img
                      src={f.image}
                      alt={`${f.title} - Spa Cannes Zara Zaotya Beauté`}
                      className="w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <f.icon size={24} className="text-primary" />
                      <h3 className="font-heading text-2xl gold-gradient-text">
                        {f.title}
                      </h3>
                    </div>
                    <div className="gold-separator !mx-0 !w-12 mb-6" />
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {f.description}
                    </p>
                    <LocalizedLink
                      to="/reservation"
                      className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    >
                      {t.services.bookNow}
                    </LocalizedLink>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 3 — Nos Soins                                           */}
      {/* ================================================================ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Plus de 80 Prestations
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Nos Soins Beauté & Bien-Être
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed">
                En plus de son espace spa d'exception, Zara Zaotya Beauté est un
                institut de beauté complet proposant une gamme étendue de soins
                du visage, du corps et des cheveux. Chaque prestation est
                réalisée par des professionnels qualifiés, dans le respect des
                protocoles les plus exigeants de l'industrie de la beauté.
                Découvrez nos catégories de soins et laissez-vous guider par nos
                experts.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {treatments.map((treat) => (
                <LocalizedLink
                  key={treat.slug}
                  to={`/services/${treat.slug}`}
                  className="group bg-secondary border border-border overflow-hidden hover:border-primary transition-colors duration-300"
                >
                  <img
                    src={treat.image}
                    alt={`${treat.title} - Institut Beauté Cannes`}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-lg text-foreground mb-3 group-hover:text-primary transition-colors">
                      {treat.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {treat.description}
                    </p>
                    <span className="text-primary text-xs tracking-[0.2em] uppercase flex items-center gap-2">
                      {t.common.discover}{" "}
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </LocalizedLink>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="text-center mt-12">
              <LocalizedLink
                to="/services"
                className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-10 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                {t.common.viewAll}
              </LocalizedLink>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 4 — Spa Privatisé                                       */}
      {/* ================================================================ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                  Exclusivité Cannes
                </p>
                <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                  Expérience Spa Privée
                </h2>
                <div className="gold-separator !mx-0 !w-12 mb-8" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Pour une expérience véritablement exclusive, Zara Zaotya
                  Beauté propose la <strong>privatisation complète</strong> de
                  son espace spa. Profitez du sauna infrarouge, du jacuzzi, du
                  hammam et de la douche sensorielle en toute intimité, sans
                  aucun autre client. Cette formule unique à Cannes est idéale
                  pour les moments les plus précieux de votre vie.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    {
                      icon: Heart,
                      title: "Couples & Romantique",
                      desc: "Un moment de complicité dans un cadre luxueux et privatisé.",
                    },
                    {
                      icon: Crown,
                      title: "VIP & Célébrités",
                      desc: "Discrétion absolue pour une clientèle exigeante.",
                    },
                    {
                      icon: Users,
                      title: "Groupes & EVJF",
                      desc: "Enterrements de vie de jeune fille, anniversaires, team building.",
                    },
                    {
                      icon: Calendar,
                      title: "Événements Spéciaux",
                      desc: "Fêtes, célébrations, moments mémorables entre proches.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="bg-background border border-border p-5"
                    >
                      <item.icon
                        size={20}
                        className="text-primary mb-2"
                      />
                      <h4 className="font-heading text-sm text-foreground mb-1">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <LocalizedLink
                  to="/private-spa"
                  className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Découvrir le Spa Privé
                </LocalizedLink>
              </div>

              <div>
                <img
                  src={privateSpaImg}
                  alt="Spa privatisé à Cannes - Zara Zaotya Beauté"
                  className="w-full aspect-[3/4] object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 5 — Location Privilégiée                                */}
      {/* ================================================================ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Au Cœur de Cannes
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Une Location Privilégiée sur la Côte d'Azur
              </h2>
              <div className="gold-separator mb-8" />
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-start gap-3 mb-6">
                  <MapPin size={24} className="text-primary mt-1 shrink-0" />
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-3">
                      Situation Géographique Idéale
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Zara Zaotya Beauté est stratégiquement situé au{" "}
                      <strong>1 rue des Mimosas, 06400 Cannes</strong>, dans un
                      quartier résidentiel calme à seulement quelques minutes à
                      pied des lieux les plus emblématiques de la ville :
                    </p>
                    <ul className="text-muted-foreground text-sm space-y-2 mb-6">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <strong>La Croisette</strong> — Le boulevard mythique de
                        Cannes, bordé de palaces et de plages privées (5 min à
                        pied)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <strong>Rue d'Antibes</strong> — L'artère commerçante
                        principale de Cannes, avec ses boutiques de luxe (3 min
                        à pied)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <strong>Palais des Festivals</strong> — Le temple du
                        cinéma mondial et des congrès internationaux (10 min à
                        pied)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <strong>Le Vieux Port</strong> — Le cœur historique de
                        Cannes avec ses yachts et ses restaurants (8 min à pied)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <strong>Gare SNCF de Cannes</strong> — Connexion directe
                        Nice, Monaco, Marseille (7 min à pied)
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-secondary border border-border p-6 mb-6">
                  <h4 className="font-heading text-lg text-foreground mb-4">
                    Partenariats Hôteliers
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Zara Zaotya Beauté collabore avec les plus grands palaces et
                    hôtels de luxe de Cannes pour offrir des services spa et
                    beauté à leur clientèle la plus exigeante :
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {hotelPartners.map((hotel) => (
                      <span
                        key={hotel}
                        className="text-xs tracking-widest uppercase bg-background border border-border px-3 py-1.5 text-muted-foreground"
                      >
                        {hotel}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-secondary border border-border p-6 mb-6">
                  <h4 className="font-heading text-lg text-foreground mb-4">
                    Événements Internationaux
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Cannes accueille chaque année des événements de renommée
                    mondiale. Zara Zaotya Beauté est le partenaire beauté et
                    bien-être privilégié des participants, exposants et visiteurs
                    de ces manifestations :
                  </p>
                  <ul className="text-muted-foreground text-sm space-y-3">
                    <li>
                      <strong>Festival de Cannes</strong> — Le plus prestigieux
                      festival de cinéma au monde. Notre équipe prépare
                      coiffures, maquillages et soins pour les montées des
                      marches et les soirées officielles.
                    </li>
                    <li>
                      <strong>MIPIM</strong> — Le salon international de
                      l'immobilier, attirant des investisseurs et décideurs du
                      monde entier qui recherchent des moments de détente entre
                      deux journées de congrès.
                    </li>
                    <li>
                      <strong>Cannes Lions</strong> — Le festival international
                      de la créativité publicitaire, où les professionnels de la
                      communication apprécient notre spa après les conférences.
                    </li>
                    <li>
                      <strong>MAPIC, TFWA, ILTM</strong> — Des salons
                      professionnels majeurs dont les participants font appel à
                      nos services spa et beauté.
                    </li>
                  </ul>
                </div>

                <div className="bg-secondary border border-border p-6">
                  <h4 className="font-heading text-lg text-foreground mb-4">
                    Services Villas & Yachts
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    En plus de notre institut, Zara Zaotya Beauté propose des{" "}
                    <strong>services de beauté et de bien-être à domicile</strong>
                    , dans les villas privées et à bord des yachts mouillant dans
                    la baie de Cannes. Massages, soins du visage, coiffure,
                    maquillage : notre équipe se déplace avec tout son matériel
                    professionnel pour une expérience spa haut de gamme dans le
                    confort de votre résidence ou embarcation. Un service sur
                    mesure, discret et professionnel, digne de la French Riviera.
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 6 — Avis Clients                                        */}
      {/* ================================================================ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Satisfaction Client
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Ce que nos clients disent
              </h2>
              <div className="gold-separator mb-8" />

              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="text-primary fill-primary"
                  />
                ))}
              </div>
              <p className="text-2xl font-heading gold-gradient-text mb-4">
                4.9 / 5
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Avec une note de <strong>4.9 sur 5 sur Google</strong>, Zara
                Zaotya Beauté est l'un des instituts de beauté et spas les mieux
                notés de Cannes et de la Côte d'Azur. Nos clients louent
                régulièrement la qualité exceptionnelle des soins, le
                professionnalisme de l'équipe, l'ambiance luxueuse et intimiste
                de l'établissement, et l'attention portée à chaque détail de
                l'expérience client.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Qu'ils soient résidents cannois, touristes de passage, ou
                professionnels en déplacement pour un congrès, nos clients
                reviennent régulièrement et recommandent Zara Zaotya Beauté
                comme le meilleur spa de Cannes. La fidélité de notre clientèle
                et le bouche-à-oreille positif sont notre plus grande fierté.
              </p>

              <a
                href="https://www.google.com/maps/place/Zara+Zaotya+Beaut%C3%A9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs tracking-[0.2em] uppercase border border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Voir nos avis Google
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 7 — FAQ                                                 */}
      {/* ================================================================ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Questions Fréquentes
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Tout savoir sur le meilleur spa de Cannes
              </h2>
              <div className="gold-separator mb-8" />
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((faq) => (
                <FaqItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Section 8 — CTA Final                                           */}
      {/* ================================================================ */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionReveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                Réservez Votre Moment
              </p>
              <h2 className="font-heading text-3xl md:text-4xl gold-gradient-text mb-6">
                Vivez l'expérience du meilleur spa de Cannes
              </h2>
              <div className="gold-separator mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-8">
                Offrez-vous un moment d'exception chez Zara Zaotya Beauté.
                Que ce soit pour un massage relaxant, un soin du visage
                rajeunissant, une séance spa complète ou une privatisation pour
                un événement spécial, notre équipe vous accueille du lundi au
                samedi de 9h à 19h (basse saison) ou de 9h à 23h (haute saison, du 10 mai au 10 septembre), et le dimanche sur réservation.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <LocalizedLink
                  to="/reservation"
                  className="inline-block px-12 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                >
                  {t.common.bookAppointment}
                </LocalizedLink>
                <a
                  href={BUSINESS_PHONE_HREF}
                  className="inline-flex items-center gap-2 px-8 py-4 text-xs tracking-[0.2em] uppercase border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Phone size={16} />
                  {BUSINESS_PHONE}
                </a>
              </div>

              <p className="text-muted-foreground text-sm">
                <MapPin
                  size={14}
                  className="inline-block mr-1 text-primary"
                />
                1 rue des Mimosas, 06400 Cannes — Proche Croisette & Rue
                d'Antibes
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default BestSpaCannes;
