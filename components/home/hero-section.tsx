"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, ChevronDown } from "lucide-react"

import { useLanguage } from "../language-provider"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t, lang } = useLanguage()

  const heroImages = [
    "/images/hero/hero-1.jpg",
    "/images/hero/hero-2.jpg",
    "/images/hero/hero-3.jpg",
    "/images/hero/hero-4.jpg",
    "/images/hero/hero-5.jpg",
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })

    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 6000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(slideInterval)
    }
  }, [heroImages.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images Slider */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
          >
            <div
              className="absolute inset-0"
              style={{ transform: `translateY(${scrollY * 0.4}px)` }}
            >
              <Image
                src={src}
                alt={`SGCC hero slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/60 z-1" />

      {/* Content wrapper with z-index */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center [text-shadow:_0_2px_10px_rgba(0,0,0,0.3)]">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 backdrop-blur-sm text-accent text-sm font-medium mb-6 border border-accent/30">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {t.foundation}
          </span>
        </div>

        <h1 className="animate-fade-in-up animation-delay-100 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-4">
          <span className="text-balance block lowercase first-letter:uppercase mb-2 text-3xl sm:text-4xl">
            {t.hero.subtitle}
          </span>
          <span className="text-accent drop-shadow-lg uppercase">
            {t.hero.title}
          </span>
        </h1>

        <div className="animate-fade-in-up animation-delay-200 max-w-3xl mx-auto text-lg sm:text-xl text-primary-foreground/90 leading-relaxed mb-8 flex flex-col gap-4">
          <p>{t.hero.description}</p>
          <p className="text-base sm:text-lg opacity-80">{t.hero.secondary}</p>
        </div>

        {/* Slide Indicators */}
        <div className="animate-fade-in-up animation-delay-200 flex justify-center gap-2 mb-8">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-accent" : "bg-white/40 hover:bg-white/60"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="animate-fade-in-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 px-8 h-14 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Link href="/events">{lang === "fr" ? "Rejoignez-nous" : "Join Us This Sunday"}</Link>
          </Button>
          {/* <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-2xl border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:scale-105 px-8 h-14 text-base font-semibold backdrop-blur-sm transition-all duration-300"
          >
            <Link href="#" className="flex items-center gap-2">
              <Play className="w-5 h-5" />
              {lang === "fr" ? "Voir les sermons" : "Watch Sermons"}
            </Link>
          </Button> */}
        </div>

        {/* Stats */}
        {/* <div className="animate-fade-in-up animation-delay-400 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-3xl mx-auto">
          {[
            { value: "15+", label: lang === "fr" ? "Années de ministère" : "Years of Ministry" },
            { value: "1000+", label: lang === "fr" ? "Membres" : "Members" },
            { value: "50+", label: lang === "fr" ? "Programmes" : "Programs" },
            { value: "10+", label: lang === "fr" ? "Pays touchés" : "Countries Reached" },
          ].map((stat) => (
            <div key={stat.label} className="text-center group">
              <p className="font-serif text-3xl md:text-4xl font-bold text-accent drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </p>
              <p className="text-sm text-primary-foreground/80 mt-1">{stat.label}</p>
            </div>
          ))}
        </div> */}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <ChevronDown className="w-8 h-8 text-primary-foreground/60" />
      </div>
    </section>
  )
}
