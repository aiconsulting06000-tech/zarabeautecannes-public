import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { useLocale } from "@/i18n";

interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
  profilePhoto?: string;
  profileUrl?: string;
  service?: string;
}

// Fallback reviews if API is not configured
const fallbackReviews: Review[] = [
  {
    id: 1,
    author: "Sophie M.",
    rating: 5,
    text: "Je viens depuis juillet toutes les semaines et je ne peux plus me passer de Zara qui est exceptionnelle. Elle m'a permis de me sentir mieux dans mon corps. Un vrai moment de bonheur à chaque visite !",
    date: "2026-02",
  },
  {
    id: 2,
    author: "Nathalie R.",
    rating: 5,
    text: "Soin HydraFacial exceptionnel effectué avec professionnalisme et bienveillance par Zara. Les résultats sur mon visage sont excellents, ma peau n'a jamais été aussi belle. Je recommande à 100% !",
    date: "2026-03",
  },
  {
    id: 3,
    author: "Caroline D.",
    rating: 5,
    text: "Le spa privatif est une pépite à Cannes ! Jacuzzi, hammam, sauna et douche sensorielle dans un cadre magnifique. Nous avons passé un moment inoubliable en couple. Le personnel est aux petits soins.",
    date: "2026-01",
  },
  {
    id: 4,
    author: "Marie-Claire B.",
    rating: 5,
    text: "Institut de beauté au top à Cannes ! Zara et son équipe sont des professionnelles passionnées. Manucure semi-permanente parfaite et massage relaxant divin. Le cadre est luxueux et intimiste.",
    date: "2026-02",
  },
  {
    id: 5,
    author: "Isabelle L.",
    rating: 5,
    text: "Meilleur institut de beauté de Cannes ! J'ai testé le hammam suivi d'un gommage et d'un massage relaxant. Un pur moment de détente. Zara est adorable et très compétente. J'y retourne dès que possible.",
    date: "2025-12",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        className={i < rating ? "fill-primary text-primary" : "text-muted-foreground/30"}
      />
    ))}
  </div>
);

const GoogleIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-label="Google">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const ReviewsSection = () => {
  const { t } = useLocale();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [reviews, setReviews] = useState<Review[]>(fallbackReviews);
  const [googleRating, setGoogleRating] = useState(4.9);
  const [totalReviews, setTotalReviews] = useState(114);

  // Fetch real Google reviews
  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data) => {
        if (data.reviews && data.reviews.length > 0) {
          setReviews(data.reviews);
          setGoogleRating(data.rating || 4.9);
          setTotalReviews(data.totalReviews || 114);
        }
      })
      .catch(() => {
        // Silently fallback to hardcoded reviews
      });
  }, []);

  const getVisibleCount = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const visibleReviews = reviews.slice(currentIndex, currentIndex + visibleCount);
  if (visibleReviews.length < visibleCount) {
    visibleReviews.push(...reviews.slice(0, visibleCount - visibleReviews.length));
  }

  const displayRating = googleRating.toFixed(1).replace(".", ",");

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[11px] tracking-[0.3em] uppercase text-primary font-medium">
              Google Reviews
            </span>
            <h2 className="font-heading text-3xl md:text-4xl mt-4 mb-4 gold-gradient-text">
              {t.reviews.title}
            </h2>
            <div className="gold-separator mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              {t.reviews.subtitle}
            </p>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-background border border-border">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-foreground">{displayRating}</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="h-6 w-px bg-border" />
              <span className="text-sm text-muted-foreground">
                {t.reviews.basedOn} <strong className="text-foreground">{totalReviews}</strong> {t.reviews.reviews}
              </span>
              <div className="h-6 w-px bg-border" />
              <GoogleIcon className="w-5 h-5" />
            </div>
          </div>
        </SectionReveal>

        {/* Reviews Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleReviews.map((review) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="bg-background border border-border p-8 relative h-full flex flex-col"
                >
                  <Quote size={32} className="text-primary/10 absolute top-6 right-6" />
                  <div className="flex items-center justify-between mb-4">
                    <StarRating rating={review.rating} />
                    <span className="text-xs text-muted-foreground/50">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-foreground/80 text-sm leading-relaxed italic flex-1 mb-6">
                    "{review.text}"
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3">
                      {review.profilePhoto && (
                        <img
                          src={review.profilePhoto}
                          alt={review.author}
                          className="w-8 h-8 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div>
                        <p className="text-foreground font-medium text-sm">{review.author}</p>
                        {review.service && (
                          <p className="text-primary text-[10px] tracking-[0.15em] uppercase mt-0.5">{review.service}</p>
                        )}
                      </div>
                    </div>
                    <GoogleIcon className="w-4 h-4 opacity-40" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <button
            onClick={prev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 p-2 bg-background border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors hidden md:block"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute -right-4 top-1/2 -translate-y-1/2 p-2 bg-background border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors hidden md:block"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(reviews.length / visibleCount) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(Math.min(i * visibleCount, maxIndex))}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / visibleCount) === i
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA Google */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/place/Zara+Zaotya+Beaut%C3%A9/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-primary hover:text-primary/80 transition-colors"
          >
            <GoogleIcon />
            Voir tous les avis sur Google →
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
