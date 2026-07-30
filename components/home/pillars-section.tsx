"use client"

import Image from "next/image"
import { Sparkles, TrendingUp, Users } from "lucide-react"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "../language-provider"

export function PillarsSection() {
  const { t, lang } = useLanguage()

  const pillars = [
    {
      icon: Sparkles,
      title: t.values[0].title,
      description: t.values[0].description,
      verse: t.values[0].verse,
      color: "from-primary/20 to-primary/5",
      iconBg: "bg-primary text-primary-foreground",
      image: "/images/prayer-session.jpg",
    },
    {
      icon: TrendingUp,
      title: t.values[1].title,
      description: t.values[1].description,
      verse: t.values[1].verse,
      color: "from-accent/20 to-accent/5",
      iconBg: "bg-accent text-accent-foreground",
      image: "/images/community-gathering.jpg",
    },
    {
      icon: Users,
      title: t.values[2].title,
      description: t.values[2].description,
      verse: t.values[2].verse,
      color: "from-primary/15 to-accent/10",
      iconBg: "bg-primary text-primary-foreground",
      image: "/images/choir-singing.jpg",
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          {/* <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4">
            {lang === "fr" ? "Valeurs fondamentales" : "Core Values"}
          </span> */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
            <span className="text-balance">
              {lang === "fr" ? "Nos piliers" : "Our Pillars"}
            </span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {lang === "fr"
              ? "Notre église repose  sur trois piliers: "
              : "Our church stands  on three  pillars:"
            }
          </p>
        </AnimatedSection>

        {/* Pillars Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <AnimatedSection
              key={pillar.title}
              animation="fade-up"
              delay={index * 150}
              className="group relative"
            >
              <div className="relative rounded-2xl bg-card border border-border overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3">
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${pillar.color} opacity-60`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  {/* Icon overlay */}
                  <div
                    className={`absolute bottom-4 left-6 w-16 h-16 rounded-2xl ${pillar.iconBg} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}
                  >
                    <pillar.icon className="w-8 h-8" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6 pt-4">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {pillar.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-sm">
                    {/* <span className="text-muted-foreground">Scripture:</span> */}
                    <span className="font-medium text-primary">{pillar.verse}</span>
                  </div>
                </div>

                {/* Decorative number */}
                <div className="absolute top-4 right-4 font-serif text-6xl font-bold text-white/10 group-hover:text-white/20 transition-colors duration-300">
                  {index + 1}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
