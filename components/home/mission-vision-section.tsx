"use client"

import { Target, Eye, Compass, CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "../language-provider"

export function MissionVisionSection() {
  const { t, lang } = useLanguage()

  const cards = [
    {
      icon: Target,
      title: t.missionTitle,
      description: t.mission,
      accent: true,
    },
    {
      icon: Eye,
      title: t.visionTitle,
      description: t.vision,
      accent: false,
      verse: t.verse,
    },
    {
      icon: Compass,
      title: t.purpose.title,
      description: t.purpose.main,
      accent: false,
      isObjectives: true,
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-secondary/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-4">
            {lang === "fr" ? "Valeurs Fondamentales" : "Fundamental Values"}
          </span>
          {/* <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
            <span className="text-balance">{t.foundation}</span>
          </h2> */}
          <p className="text-muted-foreground leading-relaxed">
            {t.foundationDescription}
          </p>
        </AnimatedSection>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <AnimatedSection key={card.title} animation="fade-up" delay={index * 150}>
              <Card
                className={`group relative overflow-hidden rounded-2xl border-0 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl h-full ${card.accent
                  ? "bg-primary text-primary-foreground"
                  : "bg-card shadow-lg"
                  }`}
              >
                <CardContent className="p-8">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${card.accent
                      ? "bg-accent text-accent-foreground"
                      : "bg-primary/10 text-primary"
                      }`}
                  >
                    <card.icon className="w-7 h-7" />
                  </div>
                  <h3
                    className={`font-serif text-xl font-semibold mb-3 ${card.accent ? "text-primary-foreground" : "text-foreground"
                      }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`leading-relaxed ${card.accent
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                      }`}
                  >
                    {card.description}
                  </p>

                  {card.verse && (
                    <p className="text-sm font-medium text-muted-foreground  tracking-wider italic mt-4">
                      {card.verse}
                    </p>
                  )}

                  {card.isObjectives && (
                    <div className="mt-8">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="w-full relative z-10 group-hover:border-primary/50 transition-colors">
                            {lang === "fr" ? "Voir tous les objectifs" : "View all objectives"}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-serif text-primary mb-4 flex items-center gap-3">
                              <Compass className="w-6 h-6" />
                              {t.purpose.title}
                            </DialogTitle>
                          </DialogHeader>

                          <div className="space-y-8 mt-4">
                            {/* Volet Evangélisation */}
                            <div className="space-y-4">
                              <h4 className="font-semibold text-lg text-foreground flex items-center gap-2 border-b pb-2">
                                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                  1
                                </span>
                                {lang === "fr" ? "Volet Évangélisation" : "Evangelism Scope"}
                              </h4>
                              <ul className="space-y-3 pl-2">
                                {t.purpose.evangelism.map((item, idx) => (
                                  <li key={idx} className="flex gap-3 text-muted-foreground items-start">
                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Volet Social */}
                            <div className="space-y-4">
                              <h4 className="font-semibold text-lg text-foreground flex items-center gap-2 border-b pb-2">
                                <span className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                                  2
                                </span>
                                {lang === "fr" ? "Volet Social" : "Social Scope"}
                              </h4>
                              <ul className="space-y-3 pl-2">
                                {t.purpose.social.map((item, idx) => (
                                  <li key={idx} className="flex gap-3 text-muted-foreground items-start">
                                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  )}
                </CardContent>
                {/* Decorative corner - animated */}
                <div
                  className={`absolute top-0 right-0 w-20 h-20 translate-x-10 -translate-y-10 rounded-full transition-transform duration-500 group-hover:scale-150 ${card.accent ? "bg-accent/20" : "bg-primary/5"
                    }`}
                />
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
