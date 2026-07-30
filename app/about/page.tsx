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
    name: "PASTEUR ASSISTANTS",
    role: { fr: "Les Pères Assistants", en: "The Assistant Pastors" },
    bio: {
      fr: "Pasteurs dévoués soutenant la vision et le ministère de l'Église.",
      en: "Dedicated pastors supporting the vision and ministry of the Church.",
    },
    image: "/images/leadership/Pasteur_Assistant.jpeg",
  },
  {
    name: "REPRESENTANT LEGAL",
    role: { fr: "Le Représentant Légal", en: "The Legal Representative" },
    bio: {
      fr: "Représentant légal de l'Église, veillant à la conformité et à la gestion juridique.",
      en: "Legal representative of the Church, ensuring compliance and legal management.",
    },
    image: "/images/leadership/REPRESENTANT LEGAL.jpeg",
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
    name: "DIACRES",
    role: { fr: "Les diacres", en: "The Deacons of the Church" },
    bio: {
      fr: "Dévouement au service et à l'assistance dans l'Église.",
      en: "Devotion to service and assistance in the Church.",
    },
    image: "/images/leadership/DIACRES.jpeg",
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
  {
    name: "CHORAL 'True Worshippers'",
    role: {
      fr: "Groupe du Chœur 'True Worshippers'",
      en: "The 'True Worshippers' Choir",
    },
    bio: {
      fr: "Chanter et adorer le Seigneur avec passion.",
      en: "Singing and worshipping the Lord with passion.",
    },
    image: "/images/leadership/CHORAL.jpeg",
  },
  {
    name: "JEUNESSE",
    role: { fr: "Groupe de la Jeunesse", en: "The Youth Team" },
    bio: {
      fr: "Inspiration et orientation pour la future génération.",
      en: "Inspiration and guidance for the future generation.",
    },
    image: "/images/leadership/JEUNESSE.jpeg",
  },
  {
    name: "PROTOCOLE ET SECURITE",
    role: {
      fr: "Groupe de Protocole et Sécurité",
      en: "The Protocols and Security Team",
    },
    bio: {
      fr: "Accueil, ordre et révérence dans la maison de Dieu.",
      en: "Welcome, order, and reverence in God's house.",
    },
    image: "/images/leadership/PROTOCOLE ET SECURITE.jpeg",
  },
  {
    name: "HYGIENNE",
    role: { fr: "Groupe d'Hygiène", en: "The Hygiene Team" },
    bio: {
      fr: "Assurance de la propreté et de la santé dans la maison de Dieu.",
      en: "Ensuring cleanliness and health in God's house.",
    },
    image: "/images/leadership/HYGIENNE.jpeg",
  },
];

export default function AboutPage() {
  const { lang, t } = useLanguage();

  // Extract featured leaders (Pastor, Assistants, Legal Rep)
  const pastor = leaders[0];
  const assistants = leaders[1];
  const legalRep = leaders[2];
  const otherLeaders = leaders.slice(3);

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
                ? "Découvrez notre parcours, notre but et le cœur du Spiritual Gravity Center Church."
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

          {/* --- Pastor (large, centered) --- */}
          <AnimatedSection animation="fade-up" delay={0}>
            <div className="max-w-2xl mx-auto mb-10">
              <div className="relative h-80 overflow-hidden rounded-2xl shadow-xl border border-border">
                <Image
                  src={pastor.image}
                  alt={pastor.name}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="text-center mt-4">
                <h3 className="font-serif font-semibold text-foreground text-2xl mb-1">
                  {pastor.name}
                </h3>
                <p className="text-muted-foreground text-lg">
                  {pastor.bio[lang]}
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* --- Assistants & Legal Rep (two columns) --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
            <AnimatedSection animation="fade-up" delay={100}>
              <div className="flex flex-col items-center text-center">
                <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl shadow-lg border border-border">
                  <Image
                    src={assistants.image}
                    alt={assistants.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <h3 className="font-serif font-semibold text-foreground text-xl mt-4 mb-1">
                  {assistants.name}
                </h3>
                {/* <p className="text-muted-foreground text-sm">
                  {assistants.bio[lang]}
                </p> */}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={150}>
              <div className="flex flex-col items-center text-center">
                <div className="relative w-full max-w-sm aspect-[3/4] overflow-hidden rounded-2xl shadow-lg border border-border">
                  <Image
                    src={legalRep.image}
                    alt={legalRep.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <h3 className="font-serif font-semibold text-foreground text-xl mt-4 mb-1">
                  {legalRep.name}
                </h3>
                {/* <p className="text-muted-foreground text-sm">
                  {legalRep.bio[lang]}
                </p> */}
              </div>
            </AnimatedSection>
          </div>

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
            {otherLeaders.map((leader, index) => (
              <AnimatedSection
                key={leader.name}
                animation="fade-up"
                delay={index * 100 + 200}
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

      <Footer />
    </main>
  );
}
