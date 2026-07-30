"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Users, HandHeart, ArrowRight, Mail, Church, EarIcon } from "lucide-react"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "../language-provider"

export function SocialImpactSection() {
  const { t, lang } = useLanguage()

  const impacts = [
    {
      icon: Church,
      title: lang === "fr" ? "Evangélisation" : "Evangelisation",
      stat: "1,000+",
      description: lang === "fr" ? "Ames sauvées, ..." : "Souls saved annually",
    },
    {
      icon: EarIcon,
      title: lang === "fr" ? "Ecoute & Conseils,..." : "Listening & Counseling",
      stat: "400+",
      description: lang === "fr" ? "Personnes, couples ... accompagnés" : "People, couples ... supported",
    },
    {
      icon: HandHeart,
      title: lang === "fr" ? "Aide Sociale" : "Social Aid",
      stat: "1,000+",
      description: lang === "fr" ? "Personnes, familles, ... vulnérables assistées" : "Vulnerable people, families ... assisted",
    },
    {
      icon: Users,
      title: lang === "fr" ? "Reinsertion Sociale" : "Social Reintegration",
      stat: "100+",
      description: lang === "fr" ? "Jeunes désespérés,..." : "Youth reintegrated",
    },

  ]

  return (
    <section className="relative py-20 lg:py-28 text-primary-foreground overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/charity-work.jpg"
          alt="SGCC community service"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      {/* Soft glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
            {lang === "fr" ? "Faire une différence" : "Making a Difference"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            <span className="text-balance">{lang === "fr" ? " Impact" : "Impact"}</span>
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed">
            {t.purpose.main}
          </p>
        </AnimatedSection>

        {/* Impact Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((impact, index) => (
            <AnimatedSection key={impact.title} animation="fade-up" delay={index * 100}>
              <div className="group relative p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm hover:bg-primary-foreground/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent transition-all duration-300 group-hover:scale-110">
                  <impact.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
                <p className="font-serif text-4xl font-bold text-accent mb-2 transition-transform duration-300 group-hover:scale-110">
                  {impact.stat}
                </p>
                <h3 className="font-serif text-lg font-semibold mb-2">
                  {impact.title}
                </h3>
                <p className="text-sm text-primary-foreground/70">
                  {impact.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Quote */}
        <AnimatedSection animation="fade-up" delay={400} className="mt-16 text-center">
          <blockquote className="font-serif text-xl sm:text-2xl italic text-primary-foreground/90 max-w-3xl mx-auto">
            &ldquo;{lang === "fr"
              ? "La religion pure et sans tache, devant Dieu notre Père, consiste à visiter les orphelins et les veuves dans leurs afflictions."
              : "Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress."
            }&rdquo;
          </blockquote>
          <p className="mt-4 text-accent font-medium">{lang === "fr" ? "Jacques 1:27" : "James 1:27"}</p>
        </AnimatedSection>
      </div>
    </section>
  )
}
