"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Mail } from "lucide-react"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "@/components/language-provider"

export function CtaSection() {
  const { lang } = useLanguage()

  return (
    <section className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="scale">
          <div className="relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/bible-reading.jpg"
                alt="Bible study at SGCC"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/95 via-secondary/90 to-accent/20" />
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              {/* Content */}
              <div className="text-center lg:text-left max-w-xl">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
                  <span className="text-balance">
                    {lang === "fr" ? "Faites partie de notre communauté" : "Become Part of Our Community"}
                  </span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {lang === "fr"
                    ? "Que vous recherchiez une croissance spirituelle, une connexion communautaire ou un endroit pour servir, il y a une place pour vous à la SGCC."
                    : "Whether you're seeking spiritual growth, community connection, or a place to serve, there's a home for you at SGCC."
                  }
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="rounded-2xl bg-primary hover:bg-primary/90 hover:scale-105 px-8 h-14 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    {lang === "fr" ? "Visitez-nous ce dimanche" : "Visit This Sunday"}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-2xl px-8 h-14 text-base font-semibold border-primary/30 hover:bg-primary/5 hover:scale-105 transition-all duration-300"
                >
                  <Link href="/contact" className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    {lang === "fr" ? "Contactez-nous" : "Contact Us"}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
