"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Filter,
  Loader2,
  X,
  Share2,
  Bell,
  CheckCircle2,
  PlayCircle
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { supabase } from "@/lib/supabase"
import { useLanguage } from "@/components/language-provider"

type EventCategory = "all" | "prayer" | "worship" | "evangelization" | "community"

interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  category: EventCategory
  featured: boolean
  image_url: string
  streaming_url?: string
}

export default function EventsPage() {
  const { t, lang } = useLanguage()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>("all")
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const categories = [
    { value: "all", label: t.events.all },
    { value: "prayer", label: lang === "fr" ? "Prière" : "Prayer" },
    { value: "worship", label: lang === "fr" ? "Adoration" : "Worship" },
    { value: "evangelization", label: lang === "fr" ? "Évangélisation" : "Evangelization" },
    { value: "community", label: lang === "fr" ? "Communauté" : "Community" },
  ]

  const categoryColors: Record<EventCategory, string> = {
    all: "bg-muted text-muted-foreground",
    prayer: "bg-primary/10 text-primary",
    worship: "bg-accent/20 text-accent-foreground",
    evangelization: "bg-primary/20 text-primary",
    community: "bg-secondary text-secondary-foreground",
  }

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from("events")
          .select("*")
          .order("created_at", { ascending: false })

        if (error) throw error
        setEvents(data || [])
      } catch (error) {
        console.error("Error fetching events:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const filteredEvents =
    selectedCategory === "all"
      ? events
      : events.filter((event) => event.category === selectedCategory)

  const featuredEvents = filteredEvents.filter((event) => event.featured)
  const upcomingEvents = filteredEvents.filter((event) => !event.featured)

  const handleOpenDetail = (event: Event) => {
    setSelectedEvent(event)
    setIsDetailOpen(true)
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/community-gathering.jpg"
            alt="SGCC Events"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
              {t.events.badge}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-balance">
                {t.events.title} <span className="text-accent">{t.events.accent}</span>
              </span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {t.events.description}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-6 bg-secondary/50 border-b border-border sticky top-16 lg:top-20 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2 text-muted-foreground flex-shrink-0">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">{t.events.filter}</span>
            </div>
            <div className="flex gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value as EventCategory)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap",
                    selectedCategory === category.value
                      ? "bg-primary text-primary-foreground scale-105"
                      : "bg-card border border-border hover:bg-secondary hover:scale-105"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-muted-foreground animate-pulse">
            {lang === "fr" ? "Chargement des événements..." : "Loading events..."}
          </p>
        </div>
      ) : (
        <>
          {/* Featured Events */}
          {featuredEvents.length > 0 && (
            <section className="py-16 lg:py-20 bg-background overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection animation="fade-up">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
                    {t.events.featured}
                  </h2>
                </AnimatedSection>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredEvents.map((event, index) => (
                    <AnimatedSection key={event.id} animation="fade-up" delay={index * 100}>
                      <div
                        onClick={() => handleOpenDetail(event)}
                        className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary/90 text-primary-foreground hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                      >
                        {/* Background Image */}
                        <div className="absolute inset-0">
                          {event.image_url && (
                            <Image
                              src={event.image_url}
                              alt={event.title}
                              fill
                              className="object-cover opacity-20 transition-transform duration-700 group-hover:scale-110"
                            />
                          )}
                        </div>

                        <div className="relative p-6">
                          {/* Featured Badge */}
                          <div className="absolute top-4 right-4">
                            <Badge className="bg-accent text-accent-foreground animate-pulse">
                              {lang === "fr" ? "À la une" : "Featured"}
                            </Badge>
                          </div>

                          <Badge className={cn("mb-4", categoryColors[event.category])}>
                            {event.category === "evangelization"
                              ? (lang === "fr" ? "Évangélisation" : "Evangelization")
                              : event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                          </Badge>

                          <h3 className="font-serif text-xl font-semibold mb-3">{event.title}</h3>
                          <p className="text-primary-foreground/70 text-sm mb-4 line-clamp-2">{event.description}</p>

                          <div className="space-y-2 text-sm text-primary-foreground/80">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-accent" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-accent" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-accent" />
                              <span>{event.location}</span>
                            </div>
                          </div>

                          <Button
                            size="sm"
                            className="mt-6 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 w-full"
                          >
                            {t.events.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Upcoming Events */}
          <section className="py-16 lg:py-20 bg-secondary/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedSection animation="fade-up">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  {selectedCategory === "all"
                    ? t.events.upcoming
                    : (lang === "fr"
                      ? (selectedCategory === "evangelization" ? "Événements d'Évangélisation" : `Événements de ${selectedCategory}`)
                      : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Events`)}
                </h2>
              </AnimatedSection>

              {upcomingEvents.length > 0 ? (
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <AnimatedSection key={event.id} animation="fade-up" delay={index * 100}>
                      <div
                        onClick={() => handleOpenDetail(event)}
                        className="group cursor-pointer p-6 rounded-2xl bg-card border border-border hover:shadow-xl hover:border-primary/30 transition-all duration-500 hover:-translate-y-1"
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
                          <div className="relative w-full lg:w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                            {event.image_url ? (
                              <Image src={event.image_url} alt={event.title} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                                <Calendar className="w-8 h-8 text-primary/40" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1">
                            <Badge className={categoryColors[event.category]}>
                              {event.category === "evangelization"
                                ? (lang === "fr" ? "Évangélisation" : "Evangelization")
                                : event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                            </Badge>
                            <h3 className="font-serif text-lg font-semibold text-foreground my-2">{event.title}</h3>
                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{event.description}</p>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{event.date}</span>
                              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{event.time}</span>
                              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{event.location}</span>
                            </div>
                          </div>

                          <Button variant="outline" className="rounded-xl flex-shrink-0">
                            {t.events.details} <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">{t.events.noEvents}</div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-[700px] p-0 overflow-hidden rounded-3xl border-none shadow-2xl">
          {selectedEvent && (
            <div className="relative">
              {/* Event Image Header */}
              <div className="relative h-[300px] w-full">
                {selectedEvent.image_url ? (
                  <Image
                    src={selectedEvent.image_url}
                    alt={selectedEvent.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary flex items-center justify-center">
                    <ImageIcon className="w-20 h-20 text-primary-foreground/20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <Badge className={cn("absolute top-6 left-6 shadow-xl", categoryColors[selectedEvent.category])}>
                  {(t.gallery as any)[selectedEvent.category] || selectedEvent.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-8 -mt-12 relative z-10 bg-background rounded-t-[40px]">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <DialogTitle className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
                      {selectedEvent.title}
                    </DialogTitle>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/30 border border-border/50">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{lang === "fr" ? "Date" : "Date"}</p>
                          <p className="text-sm font-semibold">{selectedEvent.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/30 border border-border/50">
                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{lang === "fr" ? "Heure" : "Time"}</p>
                          <p className="text-sm font-semibold">{selectedEvent.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/30 border border-border/50">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{lang === "fr" ? "Lieu" : "Location"}</p>
                          <p className="text-sm font-semibold truncate">{selectedEvent.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10 mb-8">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
                        {lang === "fr" ? "À propos de l'événement" : "About the Event"}
                      </h4>
                      <DialogDescription className="text-foreground/80 leading-relaxed text-base italic">
                        "{selectedEvent.description}"
                      </DialogDescription>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      {selectedEvent.streaming_url ? (
                        <Button asChild className="flex-1 rounded-2xl h-14 bg-red-600 text-white text-lg shadow-xl shadow-red-600/20 hover:bg-red-700 hover:scale-[1.02] transition-all">
                          <a href={selectedEvent.streaming_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                            <div className="flex items-center gap-2">
                              <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                              </span>
                              <PlayCircle className="w-5 h-5" />
                              {t.events.watchLive}
                            </div>
                          </a>
                        </Button>
                      ) : (
                        <Button asChild className="flex-1 rounded-2xl h-14 bg-primary text-primary-foreground text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                          <Link href="/contact" className="gap-2">
                            <Bell className="w-5 h-5" />
                            {lang === "fr" ? "Nous rejoindre" : "Join Us"}
                          </Link>
                        </Button>
                      )}

                      <Button variant="outline" className="flex-1 rounded-2xl h-14 text-lg border-2 hover:bg-secondary transition-all gap-2">
                        <Share2 className="w-5 h-5" />
                        {lang === "fr" ? "Partager" : "Share"}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex items-center gap-2 text-muted-foreground justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-medium">
                    {lang === "fr" ? "Événement officiel de SGCC" : "Official SGCC Event"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  )
}
