import { useState } from "react";
import { useLocale } from "@/i18n";
import { Helmet } from "react-helmet-async";
import PageHero from "@/components/PageHero";
import SectionReveal from "@/components/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import cannesFestivalImg from "@/assets/cannes-festival-looks.jpg";
import massageImg from "@/assets/massage.jpg";
import facialImg from "@/assets/facial-treatment.jpg";
import hairImg from "@/assets/hair-styling.jpg";
import jacuzziImg from "@/assets/spa-jacuzzi.jpg";
import beautyImg from "@/assets/beauty-products.jpg";
import hammamImg from "@/assets/real-hammam-full.jpg";
import privateSpaImg from "@/assets/private-spa.jpg";
import saunaImg from "@/assets/sauna3.jpeg";
import manicureImg from "@/assets/manicure.jpg";
import cannesCroisetteImg from "@/assets/cannes-croisette.jpg";
import cannesIlesLerinsImg from "@/assets/cannes-iles-lerins.jpg";
import cannesRestaurantsImg from "@/assets/cannes_croisette_restaurants_thumbnail.jpg";
import cannesHiverImg from "@/assets/cannes-hiver.jpg";
import cannesSoinEteImg from "@/assets/cannes-soinete.jpg";
import { SITE_URL } from "@/lib/constants";
import LocalizedLink from "@/components/LocalizedLink";


type BlogCategory = "all" | "beauty" | "wellness" | "cannes" | "events" | "tips";

interface BlogPostStructure {
  id: number;
  slug: string;
  image: string;
  date: string;
  category: Exclude<BlogCategory, "all">;
}

const blogPostStructures: BlogPostStructure[] = [
  { id: 1, slug: "meilleur-spa-cannes", image: jacuzziImg, date: "2026-03-10", category: "wellness" },
  { id: 2, slug: "massage-cannes", image: massageImg, date: "2026-03-05", category: "wellness" },
  { id: 3, slug: "soins-beaute-luxe-cannes", image: facialImg, date: "2026-02-28", category: "beauty" },
  { id: 4, slug: "spa-prive-cannes-experience", image: privateSpaImg, date: "2026-02-20", category: "wellness" },
  { id: 5, slug: "festival-cannes-beaute", image: cannesFestivalImg, date: "2026-02-10", category: "events" },
  { id: 6, slug: "bienfaits-hammam-sauna", image: hammamImg, date: "2026-01-28", category: "wellness" },
  { id: 7, slug: "soins-visage-anti-age-cannes", image: beautyImg, date: "2026-01-15", category: "beauty" },
  { id: 8, slug: "manucure-nail-art-cannes", image: manicureImg, date: "2026-01-05", category: "beauty" },
  { id: 9, slug: "coiffure-evenementielle-cannes", image: hairImg, date: "2025-12-20", category: "beauty" },
  { id: 10, slug: "decouvrir-cannes-cote-azur", image: cannesCroisetteImg, date: "2026-01-20", category: "cannes" },
  { id: 11, slug: "ou-sortir-cannes-adresses-incontournables", image: cannesRestaurantsImg, date: "2025-12-10", category: "cannes" },
  { id: 12, slug: "routine-beaute-hiver-mediterranee", image: cannesHiverImg, date: "2025-11-25", category: "tips" },
  { id: 13, slug: "preparer-peau-ete-cannes", image: cannesSoinEteImg, date: "2025-11-10", category: "tips" },
];

const LOCALE_DATE_MAP: Record<string, string> = {
  fr: "fr-FR",
  en: "en-GB",
  it: "it-IT",
  ar: "ar-SA",
  ru: "ru-RU",
  zh: "zh-CN",
};

const categoryKeys: BlogCategory[] = ["all", "beauty", "wellness", "cannes", "events", "tips"];

const Blog = () => {
  const { t, locale } = useLocale();
  const [activeCategory, setActiveCategory] = useState<BlogCategory>("all");
  const [expandedPost, setExpandedPost] = useState<number | null>(null);

  const blogPosts = blogPostStructures.map((structure, index) => ({
    ...structure,
    title: t.blogPosts[index]?.title ?? "",
    excerpt: t.blogPosts[index]?.excerpt ?? "",
    content: t.blogPosts[index]?.content ?? [],
    readTime: t.blogPosts[index]?.readTime ?? "",
  }));

  const filteredPosts =
    activeCategory === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(LOCALE_DATE_MAP[locale] || "fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main>
      <Helmet>
        <title>{`${t.blog.title} | Zara Zaotya Beauté Cannes`}</title>
        <meta name="description" content="Blog beauté et bien-être de Zara Zaotya Beauté à Cannes. Conseils spa, massages, soins du visage, coiffure et actualités de notre institut de luxe sur la Côte d'Azur." />
        <meta property="og:title" content={`${t.blog.title} | Zara Zaotya Beauté`} />
        <meta property="og:description" content={t.blog.subtitle} />
        <link rel="canonical" href={`${SITE_URL}/blog`} />
      </Helmet>
      <PageHero
        title={t.blog.title}
        subtitle={t.blog.subtitle}
        image={cannesFestivalImg}
        imagePosition="center top"
        tall
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Category Filters */}
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categoryKeys.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setExpandedPost(null);
                  }}
                  className={`px-6 py-2.5 text-xs tracking-[0.2em] uppercase border transition-all duration-300 ${
                    activeCategory === cat
                      ? "gold-gradient-bg text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {t.blog.categories[cat]}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Featured Post (first post) */}
          {filteredPosts.length > 0 && (
            <SectionReveal>
              <article
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 bg-secondary border border-border overflow-hidden mb-12 cursor-pointer"
                onClick={() => setExpandedPost(expandedPost === filteredPosts[0].id ? null : filteredPosts[0].id)}
              >
                <div className="relative h-72 lg:h-auto overflow-hidden">
                  <img
                    src={filteredPosts[0].image}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground px-4 py-1.5">
                      {t.blog.categories[filteredPosts[0].category]}
                    </span>
                  </div>
                </div>
                <div className="p-10 lg:p-14 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-muted-foreground text-xs tracking-wider mb-4">
                    <span>{formatDate(filteredPosts[0].date)}</span>
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {filteredPosts[0].readTime}
                    </span>
                  </div>
                  <h2 className="font-heading text-2xl md:text-3xl gold-gradient-text mb-4 leading-tight">
                    {filteredPosts[0].title}
                  </h2>
                  <div className="gold-separator !mx-0 !w-10 mb-4" />
                  {expandedPost === filteredPosts[0].id ? (
                    <div className="space-y-4">
                      {filteredPosts[0].content.map((p, i) => (
                        <p key={i} className="text-muted-foreground leading-relaxed text-sm">{p}</p>
                      ))}
                      <LocalizedLink
                        to="/reservation"
                        className="inline-block mt-4 px-8 py-3 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                      >
                        {t.common.bookAppointment}
                      </LocalizedLink>
                    </div>
                  ) : (
                    <>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {filteredPosts[0].excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-primary text-xs tracking-[0.2em] uppercase group-hover:gap-4 transition-all duration-300">
                        {t.blog.readMore}
                        <ArrowRight size={14} />
                      </div>
                    </>
                  )}
                </div>
              </article>
            </SectionReveal>
          )}

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPosts.slice(1).map((post, i) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group bg-secondary border border-border overflow-hidden cursor-pointer flex flex-col"
                  onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground px-3 py-1">
                        {t.blog.categories[post.category]}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 text-muted-foreground text-[11px] tracking-wider mb-3">
                      <span>{formatDate(post.date)}</span>
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg gold-gradient-text mb-3 leading-snug">
                      {post.title}
                    </h3>
                    {expandedPost === post.id ? (
                      <div className="space-y-3 flex-1">
                        {post.content.map((p, j) => (
                          <p key={j} className="text-muted-foreground text-sm leading-relaxed">{p}</p>
                        ))}
                        <LocalizedLink
                          to="/reservation"
                          className="inline-block mt-3 px-6 py-2.5 text-xs tracking-[0.2em] uppercase gold-gradient-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {t.common.bookAppointment}
                        </LocalizedLink>
                      </div>
                    ) : (
                      <>
                        <p className="text-muted-foreground text-sm leading-relaxed flex-1 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-2 text-primary text-xs tracking-[0.2em] uppercase mt-5 group-hover:gap-4 transition-all duration-300">
                          {t.blog.readMore}
                          <ArrowRight size={14} />
                        </div>
                      </>
                    )}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
