"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen } from "lucide-react"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "../language-provider"

export function AboutSection() {
  const { t, lang } = useLanguage()

  return (
    <section className="relative py-20 lg:py-32 bg-background overflow-hidden ">
      <div className="absolute inset-0   z-1" />
      {/* Background Logo Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.10] lg:opacity-[0.60]">
        <div className="relative w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[800px] lg:h-[800px]">
          <Image
            src="/images/logo.jpg"
            alt="SGCC Logo Watermark"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  relative flex items-space-between justify-space-between h-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content Column (Others at Start) */}
          <AnimatedSection animation="fade-right" className="relative flex flex-col items-start justify-center h-full">
            <div className="absolute -left-4 top-0 w-1 h-24 bg-primary/20 rounded-full hidden lg:block" />

            <div className="space-y-2 mb-8">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-primary text-sm font-semibold tracking-wide uppercase">
                {lang === "fr" ? "Signification" : "Meaning"}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-foreground leading-tight">
                <span className="text-primary block">
                  {lang === "fr" ? "Centre de Gravité Spirituelle" : "Spiritual Gravity Centre"}
                </span>
              </h2>
            </div>

            <div className="space-y-8 text-muted-foreground max-w-xl">
              <p className="text-xl leading-relaxed font-light text-foreground/80">
                {t.about.intro}
              </p>

              <div className="relative p-6 sm:p-8 rounded-3xl bg-secondary/30 border border-secondary/50 group hover:shadow-lg transition-all duration-500 ">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <BookOpen className="w-12 h-12 text-primary" />
                </div>

                <p className="text-lg italic text-foreground/90 mb-6 leading-relaxed relative z-10">
                  &ldquo;{t.about.meaning}&rdquo;
                </p>

                <div className="pt-6 border-t border-primary/10">
                  <p className="font-serif font-black text-primary uppercase tracking-[0.2em] text-sm mb-2">
                    {t.about.christ}
                  </p>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                    {t.about.christDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-50">
              <Button asChild size="lg" className="rounded-2xl h-14 px-10 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all duration-300">
                <Link href="/about" className="flex items-center gap-3">
                  {lang === "fr" ? "Notre Histoire" : "Learn Our Story"}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl h-14 px-10 text-lg border-2 hover:bg-secondary/50 hover:scale-[1.02] transition-all duration-300">
                <Link href="/programs">{lang === "fr" ? "Nos Programmes" : "Our Programs"}</Link>
              </Button>
            </div>
          </AnimatedSection>


          {/* Scripture Card (Verset at End) */}
          <div className="relative flex items-center justify-end h-full">
            {/* Background decorative element */}
            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-primary/5 via-transparent to-transparent rounded-[4rem] -rotate-3 scale-110 opacity-30 pointer-events-none" />

            <AnimatedSection animation="fade-left" delay={400} className="w-full max-w-lg">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
                <div className="relative p-6 sm:p-8 rounded-3xl bg-secondary/10 border border-secondary/50 group hover:shadow-lg transition-all duration-500 ">
                  <div className="relative flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-8 border border-accent/20 group-hover:bg-accent group-hover:rotate-12 transition-all duration-700">
                      <BookOpen className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-all" />
                    </div>

                    <blockquote className="font-serif text-lg sm:text-xl text-foreground leading-relaxed mb-8 italic font-medium">
                      &ldquo;{lang === "fr"
                        ? "Car en Lui ont été crées toutes les choses qui sont dans les cieux et sur la terre, les visibles et les invisibles, trônes, dignités, dominations, autorités. Tout a été crée par Lui et pour Lui. Il est avant toutes choses, et "
                        : "For in him all things were created: things in heaven and on earth, visible and invisible, whether thrones or powers or rulers or authorities; all things have been created through him and for him. He is before all things, and "
                      }<span className="text-primary font-bold">{lang === "fr" ? "en Lui toutes choses subsistent" : "in him all things hold together"}</span>.&rdquo;
                    </blockquote>

                    <div className="w-16 h-1 bg-accent/30 rounded-full mb-4" />
                    <p className="text-accent font-black text-xl tracking-[0.2em] uppercase">{t.about.verse}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
