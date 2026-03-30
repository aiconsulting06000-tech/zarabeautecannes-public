import { useState } from "react";
import { useLocale } from "@/i18n";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";
import { SITE_URL } from "@/lib/constants";

// Institut
import realEntree from "@/assets/real-entree.jpeg";
import realSalon from "@/assets/real-salon.jpeg";
import realZara from "@/assets/real-zara.png";
import realCoiffureSalon from "@/assets/real-coiffure-salon.webp";
import realSalonManucure from "@/assets/real-salon-manucure.png";
import realEtagere from "@/assets/real-etagere.jpg";
// realEtagere2 and realHall removed (duplicates)
import realZaraAccueil from "@/assets/real-zara-accueil.jpg";

// Spa
import realJacuzzi from "@/assets/real-jacuzzi.jpeg";
import realHammam from "@/assets/real-hammam.jpg";
import realHammamFull from "@/assets/real-hammam-full.jpg";
import realDouche from "@/assets/real-douche.jpg";
import realDouche2 from "@/assets/real-douche2.jpg";
import realDouche3 from "@/assets/real-douche3.jpg";

// Soins / Cabine
import realCabine from "@/assets/real-cabine.webp";
import realTables from "@/assets/real-tables.jpg";

// Ongles
import realNailsFrench from "@/assets/real-nails-french.png";
import realNailsRed from "@/assets/real-nails-red.png";
import realNailsPink from "@/assets/real-nails-pink.png";
import realNailsBlack from "@/assets/real-nails-black.png";
import realNailsGold from "@/assets/real-nails-gold.png";
import realNailsNude from "@/assets/real-nails-nude.png";
import realNailsWhite from "@/assets/real-nails-white.png";
import realNailsStrass from "@/assets/real-nails-strass.png";

// Beauté (sourcils, lèvres)
import realSourceils1 from "@/assets/real-sourcils1.png";
import realSourceils2 from "@/assets/real-sourcils2.png";
// realSourceils3 removed (duplicate)
import realLevres from "@/assets/real-levres.png";

// Coiffure
import realCoiffureFemme from "@/assets/real-coiffure-femme.jpg";
import realCheveuxLongs from "@/assets/real-cheveux-longs.png";

// Produits
import realProduits from "@/assets/real-produits.png";
import realProduits2 from "@/assets/real-produits2.png";

// ——— Nouvelles images ———

// Institut / Ambiance
import newZara2 from "@/assets/zara2.jpeg";
import newZara3 from "@/assets/zara3.jpeg";
import newZara4 from "@/assets/zara4.jpeg";
import newZara5 from "@/assets/ZARA5.jpeg";
import newZzb from "@/assets/zzb.jpeg";
import newFleur from "@/assets/fleur.jpeg";
import newFleur2 from "@/assets/fleur2.jpeg";
import newVase from "@/assets/vase.jpeg";
import newBouteille from "@/assets/bouteille.jpeg";
import newStar from "@/assets/STAR.png";

// Spa
import newDouche4 from "@/assets/DOUCHE4.jpeg";
import newSpa1 from "@/assets/SPA1.jpeg";
import newSpa2 from "@/assets/spa2.jpeg";
import newSauna2 from "@/assets/Sauna2.jpeg";
import newSauna3 from "@/assets/sauna3.jpeg";
import newSauna4 from "@/assets/sauna4.jpeg";

// Soins / Cabine
import newCabine1 from "@/assets/cabine1.jpeg";
import newMasque from "@/assets/MASQUE.jpeg";

// Coiffure
import newCoiffeur from "@/assets/coiffeur.jpeg";
import newCheveuxDegrad from "@/assets/cheveuxdegrad.jpeg";
import newCheveuxLisse from "@/assets/cheveuxlisse.jpeg";
import newCheveuxOndules from "@/assets/cheveuxondules.jpeg";
import newCheveuxOndules1 from "@/assets/cheveuxondules1.jpeg";
import newStraight from "@/assets/straight.jpeg";

// Ongles
import newOngleRose from "@/assets/Onglerose.jpeg";
import newOngleJaune from "@/assets/onglejaune.jpeg";
import newOngleJaune2 from "@/assets/onglejaune2.jpeg";
import newOngleJauneMain from "@/assets/onglejaunemain.jpeg";

// Produits
import newOpi from "@/assets/OPI.jpeg";
import newAuthentic from "@/assets/authentic.jpeg";
import newNatural from "@/assets/natural.jpeg";
import newNatureva from "@/assets/natureva.jpeg";
import newScharwkopf from "@/assets/scharwkopf.jpeg";
import newSultane from "@/assets/sultane.jpeg";

// Événements
import newEvent from "@/assets/Event.jpeg";
import newEvent1 from "@/assets/event1.jpeg";
import newEvent2 from "@/assets/event2.jpeg";
import newEvent5 from "@/assets/event5.jpeg";
import newEvent3Video from "@/assets/Event3.mp4";
import newEvent4Video from "@/assets/Event4.mp4";

type Category = "all" | "nails" | "hair" | "spa" | "institute" | "beauty" | "events" | "products";

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  category: Exclude<Category, "all">;
  type?: "image" | "video";
}

const galleryItems: GalleryItem[] = [
  // ═══════════════════════════════════════
  // INSTITUT / AMBIANCE
  // ═══════════════════════════════════════
  { id: 15, src: realEntree, alt: "Accueil Zara Zaotya Beauté", category: "institute" },
  { id: 16, src: realSalon, alt: "Salon de Beauté", category: "institute" },
  { id: 22, src: realZara, alt: "Zara — Fondatrice", category: "institute" },
  { id: 31, src: realZaraAccueil, alt: "Zara à l'Accueil", category: "institute" },
  { id: 50, src: newZara2, alt: "Zara Zaotya — Portrait", category: "institute" },
  { id: 51, src: newZara3, alt: "Zara Zaotya — Salon", category: "institute" },
  { id: 52, src: newZara4, alt: "Zara Zaotya — Institut", category: "institute" },
  { id: 53, src: newZara5, alt: "Zara Zaotya — Accueil VIP", category: "institute" },
  { id: 54, src: newZzb, alt: "Zara Zaotya Beauté — Façade", category: "institute" },
  { id: 18, src: realCoiffureSalon, alt: "Espace Coiffure", category: "institute" },
  { id: 19, src: realSalonManucure, alt: "Espace Manucure", category: "institute" },
  { id: 55, src: newFleur, alt: "Décoration Florale — Institut", category: "institute" },
  { id: 56, src: newFleur2, alt: "Bouquet Floral — Ambiance", category: "institute" },
  { id: 57, src: newVase, alt: "Vase Décoratif — Intérieur", category: "institute" },
  { id: 58, src: newBouteille, alt: "Bouteille Design — Décoration", category: "institute" },
  { id: 59, src: newStar, alt: "Étoile Zara Zaotya", category: "institute" },
  { id: 43, src: "/videos/tour-institut.mp4", alt: "Visite de l'Institut", category: "institute", type: "video" },
  { id: 44, src: "/videos/hero-1.mp4", alt: "L'Institut Zara Zaotya Beauté", category: "institute", type: "video" },
  { id: 45, src: "/videos/hero-2.mp4", alt: "Ambiance Zara Zaotya Beauté", category: "institute", type: "video" },

  // ═══════════════════════════════════════
  // SPA
  // ═══════════════════════════════════════
  { id: 9, src: realJacuzzi, alt: "Jacuzzi Balnéothérapie", category: "spa" },
  { id: 61, src: newSpa1, alt: "Espace Spa — Détente", category: "spa" },
  { id: 62, src: newSpa2, alt: "Spa — Ambiance Relaxante", category: "spa" },
  { id: 10, src: realHammam, alt: "Hammam Traditionnel", category: "spa" },
  { id: 11, src: realHammamFull, alt: "Hammam — Vue Complète", category: "spa" },
  { id: 63, src: newSauna2, alt: "Sauna — Vue Intérieure", category: "spa" },
  { id: 64, src: newSauna3, alt: "Sauna Infrarouge — Détente", category: "spa" },
  { id: 65, src: newSauna4, alt: "Sauna — Espace Bien-être", category: "spa" },
  { id: 12, src: realDouche, alt: "Douche Sensorielle Verte", category: "spa" },
  { id: 13, src: realDouche2, alt: "Douche Sensorielle Bleue", category: "spa" },
  { id: 14, src: realDouche3, alt: "Douche Sensorielle Violette", category: "spa" },
  { id: 60, src: newDouche4, alt: "Douche Sensorielle — Expérience", category: "spa" },
  { id: 35, src: "/videos/sauna.mp4", alt: "Sauna Infrarouge", category: "spa", type: "video" },
  { id: 42, src: "/videos/douche-sensorielle.mp4", alt: "Douche Sensorielle — Expérience", category: "spa", type: "video" },

  // ═══════════════════════════════════════
  // SOINS / BEAUTÉ
  // ═══════════════════════════════════════
  { id: 23, src: realSourceils1, alt: "Restructuration Sourcils — Avant/Après", category: "beauty" },
  { id: 24, src: realSourceils2, alt: "Épilation Sourcils — Avant/Après", category: "beauty" },
  { id: 26, src: realLevres, alt: "Maquillage Lèvres — Avant/Après", category: "beauty" },
  { id: 67, src: newMasque, alt: "Masque Visage — Soin Premium", category: "beauty" },
  { id: 27, src: realCabine, alt: "Cabine de Soin Duo", category: "beauty" },
  { id: 66, src: newCabine1, alt: "Cabine de Soin — Ambiance", category: "beauty" },
  { id: 28, src: realTables, alt: "Tables de Massage", category: "beauty" },
  { id: 36, src: "/videos/sultan-saba.mp4", alt: "Rituel La Sultane de Saba", category: "beauty", type: "video" },

  // ═══════════════════════════════════════
  // COIFFURE
  // ═══════════════════════════════════════
  { id: 7, src: realCoiffureFemme, alt: "Brushing Professionnel", category: "hair" },
  { id: 8, src: realCheveuxLongs, alt: "Coiffure Cheveux Longs", category: "hair" },
  { id: 70, src: newCoiffeur, alt: "Coiffeur — Coupe Homme", category: "hair" },
  { id: 72, src: newCheveuxDegrad, alt: "Dégradé — Coupe Tendance", category: "hair" },
  { id: 73, src: newCheveuxLisse, alt: "Cheveux Lisses — Lissage", category: "hair" },
  { id: 74, src: newCheveuxOndules, alt: "Cheveux Ondulés — Waves", category: "hair" },
  { id: 75, src: newCheveuxOndules1, alt: "Ondulations — Style Naturel", category: "hair" },
  { id: 76, src: newStraight, alt: "Cheveux Raides — Lissage Brésilien", category: "hair" },
  { id: 32, src: "/videos/rituel-capillaire.mp4", alt: "Rituel Capillaire Premium", category: "hair", type: "video" },
  { id: 33, src: "/videos/hair-treatment.mp4", alt: "Soin Capillaire en Cabine", category: "hair", type: "video" },
  { id: 34, src: "/videos/amazing-hair.mp4", alt: "Résultat Coiffure Sublime", category: "hair", type: "video" },
  { id: 37, src: "/videos/extensions.mp4", alt: "Extensions Cheveux", category: "hair", type: "video" },
  { id: 38, src: "/videos/soin-lissant.mp4", alt: "Soin Lissant Premium", category: "hair", type: "video" },
  { id: 39, src: "/videos/soins-cheveux.mp4", alt: "Soins Capillaires", category: "hair", type: "video" },
  { id: 40, src: "/videos/brushing.mp4", alt: "Brushing Élégant", category: "hair", type: "video" },
  { id: 41, src: "/videos/curly-hair.mp4", alt: "Boucles Parfaites", category: "hair", type: "video" },

  // ═══════════════════════════════════════
  // ONGLES
  // ═══════════════════════════════════════
  { id: 1, src: realNailsFrench, alt: "French Manucure Classique", category: "nails" },
  { id: 2, src: realNailsRed, alt: "Manucure Rouge Passion", category: "nails" },
  { id: 3, src: realNailsPink, alt: "Nail Art French Rose", category: "nails" },
  { id: 4, src: realNailsBlack, alt: "Manucure Noire Élégante", category: "nails" },
  { id: 5, src: realNailsGold, alt: "Nail Art Doré", category: "nails" },
  { id: 6, src: realNailsNude, alt: "Manucure Nude Naturelle", category: "nails" },
  { id: 46, src: realNailsWhite, alt: "Manucure & Pédicure Blanches", category: "nails" },
  { id: 47, src: realNailsStrass, alt: "Nail Art Cristal & Strass", category: "nails" },
  { id: 80, src: newOngleRose, alt: "Ongles Rose Élégant", category: "nails" },
  { id: 81, src: newOngleJaune, alt: "Ongles Jaune Soleil", category: "nails" },
  { id: 82, src: newOngleJaune2, alt: "Nail Art Jaune & Or", category: "nails" },
  { id: 83, src: newOngleJauneMain, alt: "Manucure Jaune — Mains", category: "nails" },

  // ═══════════════════════════════════════
  // PRODUITS
  // ═══════════════════════════════════════
  { id: 20, src: realEtagere, alt: "Produits Professionnels Bio Straight", category: "products" },
  { id: 29, src: realProduits, alt: "Authentic Beauty Concept", category: "products" },
  { id: 30, src: realProduits2, alt: "Soins Capillaires Schwarzkopf", category: "products" },
  { id: 85, src: newOpi, alt: "OPI — Vernis Professionnels", category: "products" },
  { id: 86, src: newAuthentic, alt: "Authentic Beauty Concept", category: "products" },
  { id: 87, src: newNatural, alt: "Produits Naturels", category: "products" },
  { id: 88, src: newNatureva, alt: "Natureva — Soins Bio", category: "products" },
  { id: 89, src: newScharwkopf, alt: "Schwarzkopf Professional", category: "products" },
  { id: 90, src: newSultane, alt: "La Sultane de Saba", category: "products" },

  // ═══════════════════════════════════════
  // ÉVÉNEMENTS
  // ═══════════════════════════════════════
  { id: 91, src: newEvent, alt: "Événement — Zara Zaotya Beauté", category: "events" },
  { id: 92, src: newEvent1, alt: "Soirée Événementielle", category: "events" },
  { id: 93, src: newEvent2, alt: "Maquillage Événement Cannes", category: "events" },
  { id: 94, src: newEvent5, alt: "Prestation VIP — Événement", category: "events" },
  { id: 95, src: newEvent3Video, alt: "Événement Cannes — Backstage", category: "events", type: "video" },
  { id: 96, src: newEvent4Video, alt: "Événement Beauté — Highlights", category: "events", type: "video" },
];

const categoryKeys: Category[] = ["all", "institute", "spa", "hair", "beauty", "nails", "products", "events"];

const categoryLabels: Record<Category, Record<string, string>> = {
  all: { fr: "Tout", en: "All", it: "Tutto", ar: "الكل", ru: "Все", zh: "全部" },
  nails: { fr: "Ongles", en: "Nails", it: "Unghie", ar: "أظافر", ru: "Ногти", zh: "美甲" },
  hair: { fr: "Coiffure", en: "Hair", it: "Capelli", ar: "شعر", ru: "Волосы", zh: "发型" },
  spa: { fr: "Spa", en: "Spa", it: "Spa", ar: "سبا", ru: "Спа", zh: "水疗" },
  institute: { fr: "Institut", en: "Institute", it: "Istituto", ar: "المعهد", ru: "Институт", zh: "美容院" },
  beauty: { fr: "Soins", en: "Treatments", it: "Trattamenti", ar: "علاجات", ru: "Уход", zh: "护理" },
  products: { fr: "Produits", en: "Products", it: "Prodotti", ar: "منتجات", ru: "Продукция", zh: "产品" },
  events: { fr: "Événements", en: "Events", it: "Eventi", ar: "فعاليات", ru: "Мероприятия", zh: "活动" },
};

const Gallery = () => {
  const { t, locale } = useLocale();
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <main>
      <Helmet>
        <title>{`${t.gallery.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content={t.gallery.subtitle} />
        <meta property="og:title" content={`${t.gallery.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.gallery.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/gallery`} />
      </Helmet>
      <PageHero
        title={t.gallery.title}
        subtitle={t.gallery.subtitle}
        image={realEntree}
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Category Filters */}
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categoryKeys.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 text-xs tracking-[0.2em] uppercase border transition-all duration-300 ${
                    activeCategory === cat
                      ? "gold-gradient-bg text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {categoryLabels[cat][locale] || categoryLabels[cat].en}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Gallery Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-square overflow-hidden cursor-pointer bg-secondary"
                  onClick={() => setSelectedImage(item)}
                >
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      muted
                      loop
                      playsInline
                      onMouseEnter={(e) => e.currentTarget.play()}
                      onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="text-center px-4">
                      <div className="gold-separator mb-3" />
                      <p className="text-white text-sm font-light tracking-wide">
                        {item.alt}
                      </p>
                    </div>
                  </div>
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 group-hover:opacity-0 transition-opacity duration-500">
                      <div className="w-14 h-14 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <Play size={24} className="text-white ml-1" fill="white" />
                      </div>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[10px] tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground px-3 py-1">
                      {categoryLabels[item.category][locale] || categoryLabels[item.category].en}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedImage.type === "video" ? (
                <video
                  src={selectedImage.src}
                  autoPlay
                  controls
                  loop
                  playsInline
                  className="w-full h-full max-h-[80vh] object-contain"
                />
              ) : (
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-full max-h-[80vh] object-contain"
                />
              )}
              <div className="mt-4 text-center">
                <p className="text-white/80 text-sm font-light tracking-wide">
                  {selectedImage.alt}
                </p>
                <span className="inline-block mt-2 text-[10px] tracking-[0.2em] uppercase text-primary">
                  {categoryLabels[selectedImage.category][locale] || categoryLabels[selectedImage.category].en}
                </span>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 md:top-0 md:right-0 p-2 text-white/70 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
