"use client"

import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Clock,
  Users,
  Music,
  BookOpen,
  Hand,
  Sparkles,
  Calendar,
  MapPin,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "@/components/language-provider"

export default function SchedulePage() {
  const { lang } = useLanguage()

  const weeklySchedule = [
    {
      day: lang === "fr" ? "Dimanche" : "Sunday",
      isMainDay: true,
      image: "/images/hero-worship.jpg",
      events: [
        {
          time: "8h00 - 8h45",
          name: lang === "fr" ? "Foundation’s Word" : "Foundation’s Word",
          description: lang === "fr"
            ? "Permettre une croissance spirituelle grâce à la connaissance de la parole de Dieu via un enseignement biblique sûr."
            : "Enabling spiritual growth through the knowledge of God's word via sound biblical teaching.",
          icon: BookOpen,
        },
        {
          time: "9h00 - 12h30",
          name: lang === "fr" ? "Culte Dominical" : "Sunday Service",
          description: lang === "fr"
            ? "Expérimenter la Présence de Dieu à travers les Louange-Adorations et Bénéficier une Parole Authentique transformant votre vie."
            : "Experiencing God's Presence through Praise-Worship and benefiting from an Authentic Word transforming your life.",
          icon: Sparkles,
        },
      ],
    },
    {
      day: lang === "fr" ? "Mardi" : "Tuesday",
      isMainDay: false,
      events: [
        {
          time: "17h30 - 19h00",
          name: lang === "fr"
            ? "1er Mardi du Mois : Croisade des femmes et Jeunes filles"
            : "1st Tuesday of the Month: Women & Young Girls Crusade",
          description: lang === "fr"
            ? "Démontrer la valeur de la femme à travers ses capacités spirituelles, son rôle dans l’épanouissement de son foyer et le développement de la communauté ."
            : "Demonstrating the value of women through their spiritual abilities and their role in the community.",
          icon: Users,
        },
      ],
    },
    {
      day: lang === "fr" ? "Mercredi" : "Wednesday",
      isMainDay: false,
      events: [
        {
          time: "10h00 - 14h00",
          name: lang === "fr" ? "Accueil, Ecoute, Conseil psychologique et spirituel et Prière" : "Reception, Listening, Counseling/Psychological and spiritual support and Prayer",
          description: lang === "fr"
            ? "« Apporter un confort, une stabilité psychologique et spirituelle pour ceux qui sont dans le besoin »."
            : "Psychological and spiritual support and prayer: Bringing comfort and stability to those in need.",
          icon: Hand,
        },
        {
          time: "17h30 - 19h00",
          name: lang === "fr" ? "Répétition Chorale" : "Choir Rehearsal",
          description: lang === "fr" ? "Préparation vocale et pratique de l'équipe de louange." : "Vocal preparation and practice for the worship team.",
          icon: Music,
        },
      ],
    },
    {
      day: lang === "fr" ? "Jeudi" : "Thursday",
      isMainDay: false,
      events: [
        {
          time: "12h00 - 16h30",
          name: lang === "fr" ? "Autel de Prière pour la chorale" : "Prayer Altar for the choir",
          description: lang === "fr"
            ? "« Optimiser les moments d’intimité avec Dieu afin de louer et adorer l’Eternel avec une onction divine »"
            : "Optimizing moments of intimacy with God to praise and worship the Eternal with a divine anointing.",
          icon: Hand,
        },
        {
          time: "17h30 - 19h30",
          name: lang === "fr" ? "Louange et Adoration" : "Praise and Worship",
          description: lang === "fr"
            ? "« Vivre des moments merveilleux afin d’expérimenter la Présence de Dieu avec notre groupe de louange : True Worshippers »"
            : "Experiencing wonderful moments with God through our worship group: True Worshippers.",
          icon: Music,
        },
      ],
    },
    {
      day: lang === "fr" ? "Vendredi" : "Friday",
      isMainDay: false,
      events: [
        {
          time: "9h00 - 14h00",
          name: lang === "fr" ? "Prière d'Intercession" : "Intercession Prayer",
          description: lang === "fr"
            ? "« Programme spécial pour intercéder en faveur des ministres du culte, des activités de l’église, du corps du Christ et de la nation »"
            : "Special program to intercede for ministers, church activities, and the nation.",
          icon: Hand,
        },
      ],
    },
    {
      day: lang === "fr" ? "Samedi" : "Saturday",
      isMainDay: false,
      events: [
        {
          time: "7h00 - 9h00",
          name: lang === "fr" ? "Nettoyage et Hygiène" : "Cleaning & Hygiene",
          description: lang === "fr" ? "Entretien et préparation des locaux de l'église." : "Maintenance and preparation of church premises.",
          icon: Sparkles,
        },
        {
          time: "14h00 - 16h00",
          name: lang === "fr" ? "Répétition Chorale" : "Choir Rehearsal",
          description: lang === "fr" ? "Préparation vocale et pratique de l'équipe de louange pour le culte dominical." : "Extended practice for the Sunday service.",
          icon: Music,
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
            src="/images/choir-singing.jpg"
            alt="SGCC Worship"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
              {lang === "fr" ? "Programme Hebdomadaire" : "Weekly Schedule"}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-balance">
                {lang === "fr" ? "Rejoignez-nous " : "Join Us "}
              </span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {lang === "fr"
                ? "Nos portes sont toujours ouvertes. Trouvez un culte ou une activité qui correspond à votre emploi du temps."
                : "Our doors are always open. Find a service or activity that fits your schedule."
              }
            </p>
          </div>
        </div>
      </section>

      {/* Location Banner */}
      <section className="bg-accent py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-accent-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              <span className="font-medium">Bujumbura, Burundi</span>
            </div>
            <span className="hidden sm:inline">|</span>
            <span className="text-sm">
              {lang === "fr" ? "Toutes les heures sont locales (Heure d'Afrique de l'Est)" : "All times are local (East Africa Time)"}
            </span>
          </div>
        </div>
      </section>

      {/* Schedule Grid */}
      <section className="py-20 lg:py-28 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              {lang === "fr" ? "Activités Hebdomadaires" : "Weekly Activities"}
            </h2>
            <p className="text-muted-foreground">
              {lang === "fr"
                ? "Planifiez votre semaine avec nous. Chaque rassemblement est une opportunité de croissance spirituelle et de communion."
                : "Plan your week with us. Every gathering is an opportunity for spiritual growth and fellowship."
              }
            </p>
          </AnimatedSection>

          {/* Schedule Cards */}
          <div className="grid gap-6 lg:gap-8">
            {weeklySchedule.map((day, dayIndex) => (
              <AnimatedSection key={day.day} animation="fade-up" delay={dayIndex * 100}>
                <div
                  className={`rounded-2xl border overflow-hidden transition-all duration-500 hover:shadow-xl ${day.isMainDay
                    ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground border-primary"
                    : "bg-card border-border hover:border-primary/30"
                    }`}
                >
                  {/* Main Day with Image Header */}
                  {day.isMainDay && day.image && (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={day.image}
                        alt={`${day.day} Service`}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                      <div className="absolute bottom-4 left-6 flex items-center gap-3">
                        <Calendar className="w-6 h-6 text-accent" />
                        <h3 className="font-serif text-2xl font-bold">{day.day}</h3>
                        <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                          {lang === "fr" ? "Jour de Culte Principal" : "Main Worship Day"}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Regular Day Header */}
                  {!day.isMainDay && (
                    <div className="px-6 py-4 border-b border-border bg-secondary/30">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <h3 className="font-serif text-xl font-semibold">{day.day}</h3>
                      </div>
                    </div>
                  )}

                  {/* Events */}
                  <div className="p-6">
                    <div className="space-y-4">
                      {day.events.map((event, eventIndex) => (
                        <div
                          key={event.name}
                          className={`flex flex-col sm:flex-row sm:items-start gap-4 group ${eventIndex > 0
                            ? day.isMainDay
                              ? "pt-4 border-t border-primary-foreground/20"
                              : "pt-4 border-t border-border"
                            : ""
                            }`}
                        >
                          {/* Icon */}
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${day.isMainDay
                              ? "bg-accent/20 text-accent"
                              : "bg-primary/10 text-primary"
                              }`}
                          >
                            <event.icon className="w-6 h-6" />
                          </div>

                          {/* Content */}
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1">
                              <h4
                                className={`font-semibold ${day.isMainDay ? "text-primary-foreground" : "text-foreground"
                                  }`}
                              >
                                {event.name}
                              </h4>
                              <div
                                className={`flex items-center gap-1.5 text-sm ${day.isMainDay
                                  ? "text-primary-foreground/70"
                                  : "text-muted-foreground"
                                  }`}
                              >
                                <Clock className="w-4 h-4" />
                                <span>{event.time}</span>
                              </div>
                            </div>
                            <p
                              className={`text-sm ${day.isMainDay
                                ? "text-primary-foreground/70"
                                : "text-muted-foreground"
                                }`}
                            >
                              {event.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Special Note with Image */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/church-interior.jpg"
            alt="SGCC Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-secondary/95" />
        </div>
        <AnimatedSection animation="fade-up" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              {lang === "fr" ? "Première Visite ?" : "First Time Visiting?"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {lang === "fr"
                ? "Nous serions ravis de vous accueillir ! Notre culte dominical est le moment idéal pour découvrir notre communauté. Arrivez quelques minutes plus tôt et notre équipe d'accueil vous aidera à vous installer."
                : "We'd love to welcome you! Our Sunday service is the perfect time to experience our community. Arrive a few minutes early and our welcoming team will help you get settled."
              }
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild className="rounded-xl bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300">
                <Link href="/contact">{lang === "fr" ? "Planifier votre visite" : "Plan Your Visit"}</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-xl hover:scale-105 transition-all duration-300">
                <Link href="/about">{lang === "fr" ? "En savoir plus" : "Learn About Us"}</Link>
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </main>
  )
}
