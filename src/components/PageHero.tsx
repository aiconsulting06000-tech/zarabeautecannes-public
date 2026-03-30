import { motion } from "framer-motion";
import LocalizedLink from "@/components/LocalizedLink";

interface PageHeroProps {
  title: string;
  subtitle: string;
  image?: string;
  video?: string;
  ctaText?: string;
  ctaLink?: string;
  imagePosition?: string;
  tall?: boolean;
}

const PageHero = ({ title, subtitle, image, video, ctaText, ctaLink, imagePosition, tall }: PageHeroProps) => {
  return (
    <section className={`relative ${video ? "h-screen bg-black" : tall ? "h-[85vh] min-h-[600px]" : "h-[70vh] min-h-[500px]"} flex items-center justify-center overflow-hidden`}>
      {video ? (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-contain scale-[2.1]"
        />
      ) : image ? (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      ) : null}
      <div className="absolute inset-0 luxury-overlay" />
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="gold-separator mb-8" />
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl gold-gradient-text mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-foreground/80 text-lg md:text-xl leading-relaxed font-light max-w-2xl mx-auto">
            {subtitle}
          </p>
          {ctaText && ctaLink && (
            ctaLink.startsWith("/") ? (
              <LocalizedLink
                to={ctaLink}
                className="inline-block mt-10 px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {ctaText}
              </LocalizedLink>
            ) : (
              <a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-10 px-10 py-4 text-xs tracking-[0.3em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                {ctaText}
              </a>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
