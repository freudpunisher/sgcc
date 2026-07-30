"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "@/components/language-provider"

interface ScheduleEvent {
  time: string
  name: string
  description?: string
}

interface DaySchedule {
  day: string
  highlight: boolean
  events: ScheduleEvent[]
}

export function SchedulePreview() {
  const { lang } = useLanguage()

  const scheduleItems: DaySchedule[] = [
    {
      day: lang === "fr" ? "Dimanche" : "Sunday",
      highlight: true,
      events: [
        { time: "8h00 - 8h45", name: "Foundation’s Word" },
        { time: "9h00 - 12h30", name: lang === "fr" ? "Culte Dominical" : "Sunday Service" },
      ],
    },
    {
      day: lang === "fr" ? "Mardi" : "Tuesday",
      highlight: false,
      events: [{
        time: "17h30 - 19h00",
        name: lang === "fr" ? "1er Mardi du Mois : Croisade des femmes et Jeunes filles" : "1st Tuesday of the Month: Women & Girls Crusade",
        description: lang === "fr"
          ? "« ABO UMUMARO MURI VYINSHI » : Démontrer la valeur de la femme à travers ses capacités spirituelles et son rôle dans la communauté."
          : "Demonstrating the value of women through their spiritual abilities and their role in the community."
      }],
    },
    {
      day: lang === "fr" ? "Mercredi" : "Wednesday",
      highlight: false,
      events: [
        { time: "10h00 - 14h00", name: lang === "fr" ? "Ecoute & Conseil" : "Counseling & Support" },
        { time: "17h30 - 19h00", name: lang === "fr" ? "Répétition Chorale" : "Choir Rehearsal" }
      ],
    },
    {
      day: lang === "fr" ? "Jeudi" : "Thursday",
      highlight: false,
      events: [
        { time: "12h00 - 16h30", name: lang === "fr" ? "Autel de Prière" : "Prayer Altar" },
        { time: "17h30 - 19h30", name: lang === "fr" ? "Louange et Adoration" : "Praise and Worship" }
      ],
    },
    {
      day: lang === "fr" ? "Vendredi" : "Friday",
      highlight: false,
      events: [{ time: "9h00 - 14h00", name: lang === "fr" ? "Prière d'Intercession" : "Intercessory Prayer" }],
    },
    {
      day: lang === "fr" ? "Samedi" : "Saturday",
      highlight: false,
      events: [
        { time: "7h00 - 9h00", name: lang === "fr" ? "Nettoyage & Hygiène" : "Cleaning & Hygiene" },
        { time: "14h00 - 16h00", name: lang === "fr" ? "Répétition Chorale" : "Choir Rehearsal" }
      ],
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <AnimatedSection animation="fade-right">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-sm font-medium mb-4">
              {lang === "fr" ? "Programme hebdomadaire" : "Weekly Schedule"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              <span className="text-balance">
                {lang === "fr" ? "Rejoignez-nous" : "Join Us"}
              </span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {lang === "fr"
                ? "Nos portes sont ouvertes tout au long de la semaine pour divers services, prières et moments de communion."
                : "Our doors are open throughout the week for various services, prayers, and fellowship opportunities."
              }
            </p>

            {/* Featured Sunday with Image */}
            <div className="relative rounded-2xl bg-primary text-primary-foreground mb-6 overflow-hidden">
              <div className="absolute inset-0">
                <Image
                  src="/images/pastor-preaching.jpg"
                  alt="Sunday Service"
                  fill
                  className="object-cover opacity-20"
                />
              </div>
              <div className="relative p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-lg">
                    <Calendar className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="font-serif font-semibold text-lg">{lang === "fr" ? "Culte Dominical" : "Sunday Service"}</p>
                    <p className="text-sm text-primary-foreground/70">
                      {lang === "fr" ? "Notre rassemblement principal" : "Our main gathering"}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>{lang === "fr" ? "Enseignement: 8h00 - 8h45" : "Foundation Teaching: 8:00 AM - 8:45 AM"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span>{lang === "fr" ? "Culte Principal: 9h00 - 12h30" : "Main Service: 9:00 AM - 12:30 PM"}</span>
                  </div>
                </div>
              </div>
            </div>

            <Button asChild className="rounded-xl bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300">
              <Link href="/schedule" className="flex items-center gap-2">
                {lang === "fr" ? "Voir le programme complet" : "View Full Schedule"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>

          {/* Schedule Cards with Timeline Animation */}
          <AnimatedSection animation="fade-left" delay={200}>
            <div className="relative space-y-4">
              {/* Timeline line */}
              <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

              {scheduleItems.map((item, index) => (
                <div
                  key={item.day}
                  className={`relative pl-14 transition-all duration-500 hover:translate-x-2`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-4 top-5 w-4 h-4 rounded-full border-2 ${item.highlight
                    ? "bg-accent border-accent"
                    : "bg-background border-primary"
                    }`} />

                  <div
                    className={`p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg ${item.highlight
                      ? "bg-accent/10 border-accent/30 hover:bg-accent/15"
                      : "bg-card border-border hover:border-primary/30"
                      }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif font-semibold text-foreground mb-2">
                          {item.day}
                        </h3>
                        <div className="space-y-1">
                          {item.events.map((event) => (
                            <div
                              key={event.name}
                              className="group/event"
                            >
                              <div className="flex items-center gap-2 text-sm mb-1">
                                <span className="text-muted-foreground w-24 flex-shrink-0">
                                  {event.time}
                                </span>
                                <span className="text-foreground font-medium group-hover/event:text-primary transition-colors">
                                  {event.name}
                                </span>
                              </div>
                              {event.description && (
                                <p className="text-xs text-muted-foreground pl-26 sm:pl-26 leading-relaxed">
                                  {event.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      {item.highlight && (
                        <span className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium animate-pulse">
                          {lang === "fr" ? "Jour Principal" : "Main Day"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
