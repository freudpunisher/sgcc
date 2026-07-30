"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Globe,
  Heart,
  HandHeart,
  Briefcase,
  ArrowRight
} from "lucide-react"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "../language-provider"

export function ActivitiesSection() {
  const { t, lang } = useLanguage()

  const activities = [
    {
      icon: Globe,
      title: lang === "fr" ? "Évangélisation" : "Evangelization",
      description: lang === "fr"
        ? "Diffuser l’Évangile de Jésus-Christ à travers diverses plateformes et toucher les âmes au niveau local et mondial"
        : "Spreading the Gospel of Jesus Christ through various platforms and reaching souls locally and globally.",
      link: "/programs#evangelization",
      image: "/images/evangelization.jpg",
    },
    {
      icon: Heart,
      title: lang === "fr" ? "Actions Sociales" : "Social Actions",
      description: lang === "fr"
        ? "Actions de bienfaisance, création d’écoles et hôpitaux."
        : "Charity actions, creation of schools and hospitals.",
      link: "/programs#social-actions",
      image: "/images/charity-work.jpg",
    },
    {
      icon: HandHeart,
      title: lang === "fr" ? "Réinsertion" : "Reintegration",
      description: lang === "fr"
        ? "Soutien aux enfants de la rue et réinsertion sociale."
        : "Street children support and social reintegration.",
      link: "/programs#reintegration",
      image: "/images/youth-group.jpg",
    },
    {
      icon: Briefcase,
      title: lang === "fr" ? "Économie" : "Economic",
      description: lang === "fr"
        ? "Projets générateurs de revenus pour l'indépendance financière."
        : "Income-generating projects for financial independence.",
      link: "/programs#economic",
      image: "/images/community-gathering.jpg",
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
          <AnimatedSection animation="fade-right" className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-4">
              {lang === "fr" ? "Ce que nous faisons" : "What We Do"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              <span className="text-balance">{lang === "fr" ? "Realisations" : "Our Achievements"}</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {lang === "fr"
                ? "Nous nous engageons à transformer des vies à travers divers ministères et programmes d'entraide."
                : "We're committed to transforming lives through various ministries and outreach programs."
              }
            </p>
          </AnimatedSection>
          <AnimatedSection animation="fade-left" delay={200}>
            <Button asChild className="rounded-xl bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 self-start lg:self-auto">
              <Link href="/programs" className="flex items-center gap-2">
                {lang === "fr" ? "Voir tous les programmes" : "View All Programs"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </AnimatedSection>
        </div>

        {/* Activity Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity, index) => (
            <AnimatedSection key={activity.title} animation="fade-up" delay={index * 100}>
              <Link
                href={activity.link}
                className="group block rounded-2xl bg-card border border-border hover:border-primary/30 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                  {/* Icon overlay */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-primary/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <activity.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {activity.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {activity.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
