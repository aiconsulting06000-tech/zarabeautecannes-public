import LocalizedLink from "@/components/LocalizedLink";
import { motion } from "framer-motion";
import { useLocale } from "@/i18n";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  delay?: number;
}

const ServiceCard = ({ title, description, image, link, delay = 0 }: ServiceCardProps) => {
  const { t } = useLocale();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <LocalizedLink to={link} className="group block relative overflow-hidden">
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-colors duration-500" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="gold-separator mb-4 !mx-0 !w-12" />
          <h3 className="font-heading text-xl text-foreground mb-2">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          <span className="inline-block mt-4 text-xs tracking-[0.2em] uppercase text-primary group-hover:tracking-[0.3em] transition-all duration-300">
            {t.common.discover} →
          </span>
        </div>
      </LocalizedLink>
    </motion.div>
  );
};

export default ServiceCard;
