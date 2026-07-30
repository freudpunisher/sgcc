"use client";

import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Target, Eye, BookOpen, Users } from "lucide-react";
import { AnimatedSection } from "@/hooks/use-scroll-animation";
import { useLanguage } from "@/components/language-provider";

const leaders = [
  {
    name: "Révérend Pasteur Olivier IRAKOZE",
    bio: {
      fr: "Pasteur Visionnaire et Responsable du SGCC",
      en: "Visionary Pastor and Head of SGCC",
    },
    image: "/images/leadership/pastor.jpeg",
  },
  {
    name: "LES SAGES",
    role: { fr: "Les Sages de l'Église", en: "The Elders of the Church" },
    bio: {
      fr: "Sagesse et discernement pour guider l'Église.",
      en: "Wisdom and discernment to guide the Church.",
    },
    image: "/images/leadership/les sages.jpeg",
  },
  {
    name: "EVANGELISTES",
    role: { fr: "Les evangélistes", en: "The Evangelists of the Church" },
    bio: {
      fr: "Passion pour les âmes et l'action sociale.",
      en: "Passion for souls and social action.",
    },
    image: "/images/leadership/EVANGELISTES.jpeg",
  },
  {
    name: "PROTOCOLES",
    role: { fr: "Groupe de Protocoles", en: "Protocols Team" },
    bio: {
      fr: "Accueil, ordre et révérence dans la maison de Dieu.",
      en: "Welcome, order, and reverence in God's house.",
    },
    image: "/images/leadership/PROTOCOLE (2).jpeg",
  },
  {
    name: "INTERCESSION",
    role: { fr: "Groupe d'Intercession", en: "Intercession Team" },
    bio: {
      fr: "Le cœur qui prie pour des percées.",
      en: "The praying heart for breakthroughs.",
    },
    image: "/images/leadership/INTERCESSION .jpeg",
  },
  {
    name: "SUNDAY SCHOOL",
    role: { fr: "Groupe de l'École du Dimanche", en: "Sunday School Team" },
    bio: {
      fr: "Former la génération montante dans la foi.",
      en: "Training the next generation in faith.",
    },
    image: "/images/leadership/SUNDAY SCHOOL.jpeg",
  },
];

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Background Image */}
      <section className="relative pt-32 pb-20 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/church-interior.jpg"
            alt="SGCC Church Interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
              {lang === "fr" ? "À propos de nous" : "About Us"}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-balance">
                {lang === "fr" ? "L'histoire de " : "The Story of "}
                <span className="text-accent">SGCC</span>
              </span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {lang === "fr"
                ? "Découvrez notre parcours, notre but et le cœur du  Spiritual Gravity Center Church."
                : "Discover our journey, our purpose, and the heart behind Spiritual Gravity Center Church."}
            </p>
          </div>
        </div>
      </section>

      {/* Meaning Section */}
      <section className="py-20 lg:py-28 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection animation="fade-right">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-6">
                <span className="text-balance">
                  {lang === "fr"
                    ? "Que signifie « Spiritual Gravity Center » ?"
                    : 'What Does "Spiritual Gravity Center" Mean?'}
                </span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>{t.about.meaning}</p>
                <p>
                  <strong className="text-foreground">
                    {lang === "fr"
                      ? "Spirituellement,"
                      : "Spiritually, Jesus Christ is that center."}
                    {t.about.christ}
                  </strong>{" "}
                </p>
                <p>
                  {lang === "fr"
                    ? "Lorsque nous nous positionnons avec Christ au centre, chaque aspect de notre vie trouve son équilibre. Nos relations, notre travail, nos rêves—tout orbite autour de Lui en parfaite harmonie."
                    : "When we position ourselves with Christ at our center, every aspect of our lives finds its proper place and purpose. Our relationships, our work, nos rêves—all of it orbits around Him in perfect harmony."}
                </p>
              </div>
            </AnimatedSection>

            {/* Scripture Highlight */}
            <AnimatedSection animation="fade-left" delay={200}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl" />
                <div className="relative p-8 sm:p-12 rounded-3xl bg-card border border-border shadow-xl overflow-hidden">
                  {/* Background Image */}
                  <div className="absolute inset-0 opacity-5">
                    <Image
                      src="/images/bible-reading.jpg"
                      alt="Bible reading"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative">
                    <BookOpen className="w-12 h-12 text-accent mb-6" />
                    <blockquote className="font-serif text-xl sm:text-2xl text-foreground leading-relaxed mb-6">
                      &ldquo;
                      {lang === "fr"
                        ? "Car en Lui ont été crées toutes les choses qui sont dans les cieux et sur la terre, les visibles et les invisibles, trônes, dignités, dominations, autorités. Tout a été crée par Lui et pour Lui. Il est avant toutes choses, et "
                        : "For in him all things were created: things in heaven and on earth, visible and invisible, whether thrones or powers or rulers or authorities; all things have been created through him and for him. He is before all things, and "}
                      <span className="text-primary font-semibold">
                        {lang === "fr"
                          ? "en Lui toutes choses subsistent"
                          : "in him all things hold together"}
                      </span>
                      .&rdquo;
                    </blockquote>
                    <p className="text-accent font-semibold text-lg">
                      {t.about.verse}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      {/* <section className="py-20 lg:py-28 bg-secondary/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              {lang === "fr" ? "Notre Mission & Vision" : "Our Mission & Vision"}
            </h2>
            <p className="text-muted-foreground">
              {lang === "fr"
                ? "Les principes directeurs qui animent tout ce que nous faisons à la SGCC."
                : "The guiding principles that drive everything we do at SGCC."
              }
            </p>
          </AnimatedSection>

          
        </div>
      </section> */}

      {/* Leadership Section */}
      <section className="py-20 lg:py-28 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection
            animation="fade-up"
            className="text-center max-w-3xl mx-auto mb-12 lg:mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-4">
              {lang === "fr" ? "Nos Leaders" : "Our Leaders"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              {lang === "fr"
                ? "Rencontrez l'équipe dirigeante"
                : "Meet the Leadership Team"}
            </h2>
            <p className="text-muted-foreground">
              {lang === "fr"
                ? "Des serviteurs dévoués guidant notre famille d'église avec sagesse, amour et un cœur pour le peuple de Dieu."
                : "Dedicated servants guiding our church family with wisdom, love, and a heart for God's people."}
            </p>
          </AnimatedSection>

          {/* Pastor Card - Featured at the top */}
          <AnimatedSection animation="fade-up" delay={0}>
            <div className="max-w-2xl mx-auto mb-12">
              <div className="relative h-80 overflow-hidden">
                <Image
                  src="/images/leadership/pastor.jpeg"
                  alt="Révérend Pasteur Olivier IRAKOZE"
                  fill
                  className="object-contain transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="text-center mt-4">
                <h3 className="font-serif font-semibold text-foreground text-2xl mb-1">
                  Révérend Pasteur Olivier IRAKOZE
                </h3>
                <p className="text-muted-foreground text-lg">
                  {lang === "fr"
                    ? "Pasteur Visionnaire et Responsable du SGCC"
                    : "Visionary Pastor and Head of SGCC"}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Section Title - bold, centered, prominent */}
          <div className="text-center my-8">
            <h3 className="text-xl font-bold uppercase text-foreground tracking-wider">
              {lang === "fr"
                ? "LES COMITÉS DES DÉPARTEMENTS"
                : "DEPARTMENT COMMITTEES"}
            </h3>
            <div className="w-24 h-1 bg-primary mx-auto mt-3 rounded-full" />
          </div>

          {/* Other Leaders Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leaders.slice(1).map((leader, index) => (
              <AnimatedSection
                key={leader.name}
                animation="fade-up"
                delay={index * 100 + 100}
              >
                <div className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="font-serif font-semibold text-foreground mb-1">
                      {leader.name}
                    </h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      {/* <section className="py-20 lg:py-28 bg-secondary/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              {lang === "fr" ? "Notre Parcours" : "Our Journey"}
            </h2>
            <p className="text-muted-foreground">
              {lang === "fr"
                ? "Les étapes clés de la croissance et du développement de la SGCC."
                : "Key milestones in the growth and development of SGCC."
              }
            </p>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                year: "2008",
                title: lang === "fr" ? "Fondation de l'Église" : "Church Founded",
                description: lang === "fr"
                  ? "La SGCC a été établie à Bujumbura avec un petit groupe de croyants unis par une vision."
                  : "SGCC was established in Bujumbura with a small group of believers united by a vision.",
              },
              {
                year: "2012",
                title: lang === "fr" ? "Ouverture de la première branche" : "First Branch Opened",
                description: lang === "fr"
                  ? "Extension de notre portée avec la première branche de l'église hors de Bujumbura."
                  : "Expanded our reach with the first church branch outside Bujumbura.",
              },
              {
                year: "2015",
                title: lang === "fr" ? "Lancement des programmes sociaux" : "Social Programs Launched",
                description: lang === "fr"
                  ? "Début des initiatives de santé et d'éducation pour servir la communauté."
                  : "Started healthcare and education initiatives to serve the community.",
              },
              {
                year: "2020",
                title: lang === "fr" ? "Ministère Numérique" : "Digital Ministry",
                description: lang === "fr"
                  ? "Lancement des services en ligne et de la diffusion médiatique pour atteindre un public mondial."
                  : "Launched online services and media outreach to reach a global audience.",
              },
              {
                year: "Present",
                title: lang === "fr" ? "Impact Croissant" : "Growing Impact",
                description: lang === "fr"
                  ? "Poursuite de l'expansion de notre mission à travers le Burundi et au-delà."
                  : "Continuing to expand our mission across Burundi and beyond.",
              },
            ].map((milestone, index) => (
              <AnimatedSection key={milestone.year} animation="fade-up" delay={index * 100}>
                <div className="flex gap-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                      {milestone.year === "Present" ? (lang === "fr" ? "Auj" : "Pre") : milestone.year.slice(-2)}
                    </div>
                    {index < 4 && (
                      <div className="w-0.5 h-full bg-gradient-to-b from-primary to-primary/20 mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <span className="text-sm text-accent font-medium">
                      {milestone.year === "Present" ? (lang === "fr" ? "Présent" : "Present") : milestone.year}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section> */}

      <Footer />
    </main>
  );
}
