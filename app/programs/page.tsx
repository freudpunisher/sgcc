"use client"

import React from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Globe,
  Mic,
  Flame,
  Megaphone,
  Church,
  Sparkles,
  Radio,
  MapPin,
  Hospital,
  Baby,
  GraduationCap,
  Heart,
  HandHeart,
  Ear,
  Rocket,
  Users,
  Home,
  Briefcase,
  Building,
  Building2,
  TrendingUp,
  Wallet,
  Coins,
  Sprout,
  Plus,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "@/components/language-provider"

function CategorySlider({ images, title, color }: { images: string[], title: string, color: string }) {
  const [currentSlide, setCurrentSlide] = React.useState(0)

  React.useEffect(() => {
    if (images.length <= 1) return
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="relative h-full w-full group">
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
        >
          <Image
            src={src}
            alt={`${title} slide ${index + 1}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
      ))}
      <div className={`absolute inset-0 ${color === "bg-primary"
        ? "bg-gradient-to-r from-primary/40 to-transparent"
        : "bg-gradient-to-r from-accent/40 to-transparent"
        }`} />

      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${index === currentSlide ? "w-4 bg-white" : "w-1 bg-white/40"
                }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProgramsPage() {
  const { lang, t } = useLanguage()

  type ProgramDetail = {
    title: string;
    items: string[];
  };

  type Program = {
    icon: React.ElementType;
    title: string;
    description: string;
    details?: ProgramDetail;
  };

  type Category = {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    images: string[];
    programs: Program[];
  };

  const programCategories: Category[] = [
    {
      id: "evangelization",
      title: lang === "fr" ? "Évangélisation" : "Evangelization",
      description: lang === "fr"
        ? "Diffuser l’Évangile de Jésus-Christ à travers diverses plateformes et toucher les âmes au niveau local et mondial ."
        : "Spreading the Gospel of Jesus Christ through various platforms and reaching souls locally and globally.",
      icon: Globe,
      color: "bg-primary",
      images: Array.from({ length: 17 }, (_, i) => `/images/programs/evangelization/evangelization-${i + 1}.jpg`),
      programs: [
        {
          icon: Flame,
          title: lang === "fr" ? "Culte et croisades au niveau local" : "Worship and local crusades",
          description: lang === "fr"
            ? "Événements évangéliques à grande échelle apportant le message du salut à des milliers de personnes."
            : "Large-scale evangelistic events bringing the message of salvation to thousands.",
          details: {
            title: lang === "fr" ? "Programme hebdomadaire et événements locaux :" : "Weekly program and local events:",
            items: lang === "fr" ? [
              "Culte dominical",
              "Croisade ABO UMUMARO MURI VYNISHI",
              "Croisade NGWINO IVYEMEZE",
              "40 jours de Jeûnes et Prières (fin d’année)",
              "Baptêmes : Noël et Pâques"
            ] : [
              "Sunday worship",
              "ABO UMUMARO MURI VYNISHI Crusade",
              "NGWINO IVYEMEZE Crusade",
              "40 days of Fasting and Prayers (end of year)",
              "Baptisms: Christmas and Easter"
            ]
          }
        },
        {
          icon: Megaphone,
          title: lang === "fr" ? "Croisades d’évangélisation en milieu public" : "Evangelistic crusades in public places",
          description: lang === "fr"
            ? "Événements évangéliques à grande échelle apportant le message du salut à des milliers de personnes."
            : "Large-scale evangelistic events bringing the message of salvation to thousands.",
          details: {
            title: lang === "fr" ? "Détails des croisades et événements :" : "Crusades and events details:",
            items: lang === "fr" ? [
              "Évangélisation en milieu public (Marché Kinindo, Marché Bwiza-Jabe, Marché Kamenge, Foot for Christ ,…)",
              "Retraite de la Jeunesse (Bugarama, Jenda)"
            ] : [
              "Public evangelism (Kinindo Market, Bwiza-Jabe Market, Kamenge Market, Light of Nations in Gitega,…)",
              "Youth Retreat (Bugarama, Jenda)"
            ]
          }
        },
        {
          icon: Church,
          title: lang === "fr" ? "Branches de l'Église" : "Church Branches",
          description: lang === "fr"
            ? "Établissement de congrégations locales à travers le Burundi et les pays voisins."
            : "Establishing local congregations across Burundi and neighboring countries.",
          details: {
            title: lang === "fr" ? "Nouvelles implantations :" : "New church plants:",
            items: lang === "fr" ? [
              "Ouverture de la Succursale à Bubanza-Cimbizi"
            ] : [
              "Opening of the Branch in Bubanza-Cimbizi"
            ]
          }
        },
        {
          icon: Sparkles,
          title: lang === "fr" ? "Cérémonies et autres evenements" : "Ceremonies and other events",
          description: lang === "fr"
            ? "Célébration des moments spéciaux qui ont marqué ces événements."
            : "Celebration of special moments that marked these events.",
          details: {
            title: lang === "fr" ? "Événements spéciaux :" : "Special events:",
            items: lang === "fr" ? [
              " Ordination  des Pasteurs, des Evangélistes, des Sages, des Diacres,…)",
              "Célébration anniversaire de l’église",
              // " Célébration de remise des certificats",
              "Baptêmes : Noël et Paques",
              "Sainte Cène",
              "Etc ...."
            ] : [
              "Ordination of Pastors, Evangelists, Elders, Deacons,…)",
              "Church anniversary celebration",
              // "Certificate award ceremony",
              "Baptisms: Christmas and Easter",
              "Holy Communion",
              "Etc ...."
            ]
          }
        },
      ],
    },
    {
      id: "socio-economic",
      title: lang === "fr" ? "Domaine Socio-économique" : "Socio-Economic Domain",
      description: lang === "fr"
        ? "« Manifester l’amour du Christ par des actes de bienfaisance et de compassion envers ceux qui sont dans le besoin »."
        : "Manifesting Christ's love through acts of charity and compassion for those in need.",
      icon: Heart,
      color: "bg-accent",
      images: Array.from({ length: 36 }, (_, i) => `/images/programs/socio-economic/socio-economic-${i + 1}.jpg`),
      programs: [
        {
          icon: HandHeart,
          title: lang === "fr"
            ? "Réalisation des actions de bienfaisance"
            : "Charity Actions Implementation",
          description: lang === "fr"
            ? "Manifester l’amour du Christ par des actes de bienfaisance et de compassion envers ceux qui sont dans le besoin."
            : "Manifesting Christ's love through acts of charity and compassion for those in need.",
          details: {
            title: lang === "fr" ? "Nos actions de bienfaisance :" : "Our charitable actions:",
            items: lang === "fr" ? [
              "Dons de vivres et habits aux indigents des zones du Nord (Buterere, Mutakura, Cibitoke, Kinama)",
              "Célébration de Noël avec les enfants de la Rue",
              "Visite de charité à l’Hôpital Prince Régent Charles",
              "Souhait des Vœux et Noël à la communauté Chrétienne de Cimbizi",
              "etc..."
            ] : [
              "Donation of food and clothing to the indigent in the Northern zones (Buterere, Mutakura, Cibitoke, Kinama)",
              "Christmas celebration with street children",
              "Charity visit to the Prince Regent Charles Hospital",
              "New Year and Christmas wishes to the Christian community of Cimbizi",
              "etc..."
            ]
          }
        },
        {
          icon: Ear,
          title: lang === "fr" ? "Centre d’écoute" : "Counseling Center",
          description: lang === "fr"
            ? "Création d’un centre d’écoute pour un accompagnement spirituel et psychologique."
            : "Creation of a listening center for spiritual and psychological support.",

          details: {
            title: lang === "fr" ? " " : "",
            items: lang === "fr" ? [
              "Accueil et Ecoute",
              // "Ecoute",
              "Conseil psychologique et spirituel",
              "Prière",
              "Etc ..."
            ] : [
              "Reception and Listening",
              // "Ecoute",
              "Psychological and spiritual counseling",
              "Prayer",
              "Etc ..."
            ]
          }
        },
        {
          icon: Rocket,
          title: lang === "fr" ? "Encadrement de la jeunesse" : "Youth Mentoring",
          description: lang === "fr"
            ? "Assurer un accompagnement spirituel, moral et social des jeunes pour les aider à devenir des adultes responsables et engagés."
            : "Provides spiritual, moral and social support for young people to help them become responsible and committed adults.",

          details: {
            title: lang === "fr" ? " " : "",
            items: lang === "fr" ? [
              "Croisade des jeunes : NGWINO IVYEMEZA par édition",
              // "Ecoute",
              "Retraite de la jeunesse  à Bugarama , Jenda ...",
              "Seminaire des jeunes",
              "AGAPE des jeunes",
              "Etc ..."
            ] : [
              "Youth Crusade: NGWINO IVYEMEZA by edition",
              // "Ecoute",
              "Youth retreat in Bugarama, Jenda ...",
              "Youth seminar",
              "AGAPE of youth",
              "Etc ..."
            ]
          }
        },
        {
          icon: Heart,
          title: lang === "fr" ? "Réinsertion des Enfants" : "Children Reintegration",
          description: lang === "fr"
            ? "Projet de réinsertion familiale des enfants de la rue pour leur redonner un avenir."
            : "Family reintegration project for street children to give them a future.",
        },
        {
          icon: Briefcase,
          title: lang === "fr" ? "Réinsertion Socio-professionnelle" : "Socio-professional Reintegration",
          description: lang === "fr"
            ? "Projet d’encadrement et de réinsertion socio-professionnelle des prostitués."
            : "Mentoring and socio-professional reintegration project for vulnerable individuals.",
        },
        {
          icon: Home,
          title: lang === "fr" ? "Orphelinats et Foyers" : "Orphanages & Homes",
          description: lang === "fr"
            ? "Ouverture d’Orphelinat et Foyer pour personnes âgées pour offrir un cadre de vie digne."
            : "Opening of orphanages and homes for the elderly to provide a dignified living environment.",
        },
        {
          icon: Building2,
          title: lang === "fr" ? "Infrastructures Sociales" : "Social Infrastructure",
          description: lang === "fr"
            ? "Création des écoles, des hôpitaux, et d'autres structures essentielles pour la communauté."
            : "Creating schools, hospitals, and other essential community structures.",
        },


        {
          icon: Sprout,
          title: lang === "fr" ? "Activités Génératrices de Revenus" : "Income Generating Activities",
          description: lang === "fr"
            ? "Création des activités génératrices de revenus pour favoriser l'autonomie financière."
            : "Creating income-generating activities to promote financial autonomy.",
        },
        {
          icon: Plus,
          title: lang === "fr" ? "Et plus encore..." : "And more...",
          description: lang === "fr"
            ? "Nombreuses autres initiatives visant le bien-être spirituel et physique de tous."
            : "Many other initiatives aimed at the spiritual and physical well-being of all.",
        },
      ],
    },
  ]
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section with Background Image */}
      <section className="relative pt-32 pb-20 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/evangelization.jpg"
            alt="SGCC Programs"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
              {lang === "fr" ? "Realisations" : "Achievements"}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              <span className="text-balance">
                {lang === "fr" ? "Transformer des vies par " : "Transforming Lives Through "}{" "}
                <span className="text-accent">{lang === "fr" ? "la parole de Dieu et manifester l'amour du Christ par l'action" : "the word of God and manifest the love of Christ through action"}</span>
              </span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {lang === "fr"
                ? "Découvrez les différents ministères et programmes à travers lesquels nous servons notre communauté."
                : "Discover the various ministries and programs through which we serve our community."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Programs Sections */}
      {programCategories.map((category, categoryIndex) => (
        <section
          key={category.id}
          id={category.id}
          className={`py-20 lg:py-28 overflow-hidden ${categoryIndex % 2 === 0 ? "bg-background" : "bg-secondary/30"
            }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category Header with Image */}
            <AnimatedSection animation="fade-up" className="mb-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl ${category.color} flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110`}
                  >
                    <category.icon
                      className={`w-8 h-8 ${category.color === "bg-primary"
                        ? "text-primary-foreground"
                        : "text-accent-foreground"
                        }`}
                    />
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
                      {category.title}
                    </h2>
                    <p className="text-muted-foreground max-w-xl">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Category Image */}
                <div className="relative h-48 lg:h-64 rounded-2xl overflow-hidden shadow-lg border border-border/50">
                  <CategorySlider
                    images={category.images}
                    title={category.title}
                    color={category.color}
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Program Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.programs.map((program, index) => (
                <AnimatedSection key={program.title} animation="fade-up" delay={index * 100}>
                  <div className="group h-full p-6 rounded-2xl bg-card border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 flex flex-col">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shrink-0">
                      <program.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>

                    <div className="flex-grow">
                      <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {program.description}
                      </p>
                    </div>

                    {program.details && (
                      <div className="mt-6 pt-4 border-t border-border">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="w-full relative z-10 group-hover:border-primary/50 transition-colors">
                              {lang === "fr" ? "Voir les détails" : "View details"}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-lg">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-serif text-primary mb-2 flex items-center gap-3">
                                <program.icon className="w-6 h-6" />
                                {program.title}
                              </DialogTitle>
                            </DialogHeader>

                            <div className="space-y-4 mt-2">
                              <h4 className="font-semibold text-lg text-foreground border-b pb-2">
                                {program.details.title}
                              </h4>
                              <ul className="space-y-3 pl-1">
                                {program.details.items.map((item, idx) => (
                                  <li key={idx} className="flex gap-3 text-muted-foreground items-start">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/prayer-session.jpg"
            alt="Get involved at SGCC"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <AnimatedSection animation="fade-up" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            {lang === "fr" ? "Vous voulez vous impliquer ?" : "Want to Get Involved?"}
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            {lang === "fr"
              ? "Que vous souhaitiez faire du bénévolat, un don ou participer à nos programmes, il y a une place pour vous pour faire la différence."
              : "Whether you want to volunteer, donate, or participate in our programs, there's a place for you to make a difference."
            }
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 px-8 transition-all duration-300"
            >
              <Link href="/contact" className="flex items-center gap-2">
                {lang === "fr" ? "Contactez-nous" : "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:scale-105 px-8 transition-all duration-300"
            >
              <Link href="/events">{lang === "fr" ? "Voir les événements" : "View Events"}</Link>
            </Button>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </main>
  )
}
