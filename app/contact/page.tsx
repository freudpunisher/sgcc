"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Instagram,
  Youtube,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { useLanguage } from "@/components/language-provider"
import { supabase } from "@/lib/supabase"

export default function ContactPage() {
  const { lang, t } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      first_name: formData.get("firstName") as string,
      last_name: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    }

    try {
      const { error } = await supabase
        .from("messages")
        .insert([data])

      if (error) throw error

      setIsSubmitted(true)
      toast.success(t.contact.form.success)

      // Reset form after delay
      setTimeout(() => {
        setIsSubmitted(false)
        if (e.target instanceof HTMLFormElement) {
          e.target.reset()
        }
      }, 3000)
    } catch (error: any) {
      console.error("Error submitting message:", error)
      toast.error(lang === "fr" ? "Erreur lors de l'envoi du message." : "Error sending message.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 text-primary-foreground overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/prayer-session.jpg"
            alt="Contact SGCC"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-primary/80" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
              {t.contact.hero.badge}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-balance">
                {t.contact.hero.title} <span className="text-accent">{t.contact.hero.accent}</span>
              </span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              {t.contact.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <AnimatedSection animation="fade-right">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6">
                {t.contact.form.title}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-foreground">
                      {t.contact.form.firstName}
                    </label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      required
                      className="rounded-xl h-12 transition-all duration-300 focus:scale-[1.02]"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-foreground">
                      {t.contact.form.lastName}
                    </label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      required
                      className="rounded-xl h-12 transition-all duration-300 focus:scale-[1.02]"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">
                    {t.contact.form.email}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="rounded-xl h-12 transition-all duration-300 focus:scale-[1.02]"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">
                    {t.contact.form.phone}
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+257 XX XXX XXX"
                    className="rounded-xl h-12 transition-all duration-300 focus:scale-[1.02]"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-foreground">
                    {t.contact.form.subject}
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder={t.contact.form.placeholderSubject}
                    required
                    className="rounded-xl h-12 transition-all duration-300 focus:scale-[1.02]"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">
                    {t.contact.form.message}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t.contact.form.placeholderMessage}
                    required
                    rows={5}
                    className="rounded-xl resize-none transition-all duration-300 focus:scale-[1.01]"
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl bg-primary hover:bg-primary/90 hover:scale-[1.02] h-14 transition-all duration-300 font-bold"
                  disabled={isSubmitting || isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      {t.contact.form.sent}
                    </>
                  ) : isSubmitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                      {t.contact.form.sending}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      {t.contact.form.send}
                    </>
                  )}
                </Button>
              </form>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection animation="fade-left" delay={200}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6">
                    {t.contact.info.title}
                  </h2>
                  <div className="space-y-6">
                    {[
                      {
                        icon: MapPin,
                        title: t.contact.info.address,
                        lines: [
                          "Commune MUKAZA, Quartier Kabondo,",
                          "Avenue Rukonwe n°2",
                          "(Sur la Route Rumonge, Derrière la Station INTERPETROLE près du Pont Muha)",
                        ],
                      },
                      {
                        icon: Phone,
                        title: t.contact.info.phone,
                        lines: ["+257 61 13 13 13", "+257 69 95 05 60", "+257 79 64 10 29"],
                      },
                      {
                        icon: Mail,
                        title: t.contact.info.email,
                        lines: ["info@spiritualgravitycenterchurch.com"],
                      },
                      {
                        icon: Clock,
                        title: t.contact.info.hours,
                        lines: [t.contact.info.monFri, t.contact.info.sat],
                      },
                    ].map((item, index) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 group"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                          <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                          {item.lines.map((line, i) => (
                            <p key={i} className="text-muted-foreground">{line}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                    {t.contact.info.connect}
                  </h3>
                  <div className="flex gap-3">
                    {[
                      { icon: Facebook, label: "Facebook" },
                      { icon: Instagram, label: "Instagram" },
                      { icon: Youtube, label: "YouTube" },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href="#"
                        className="w-12 h-12 rounded-xl bg-primary hover:bg-primary/90 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-6"
                        aria-label={social.label}
                      >
                        <social.icon className="w-5 h-5 text-primary-foreground" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map Preview */}
                <div className="relative rounded-2xl overflow-hidden border border-border h-64 group">
                  <Image
                    src="/images/church-interior.jpg"
                    alt="SGCC Location"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/70 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center text-center p-6">
                    <div className="text-primary-foreground">
                      <MapPin className="w-10 h-10 mx-auto mb-3 animate-bounce" />
                      <p className="font-serif font-semibold text-lg mb-1">
                        {t.contact.info.findUs}
                      </p>
                      <p className="text-sm text-primary-foreground/80">
                        Burundi, East Africa
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Prayer Request Section */}
      <section className="relative py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/prayer-session.jpg"
            alt="Prayer request"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-secondary/95" />
        </div>
        <AnimatedSection animation="fade-up" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {t.contact.prayer.title}
            </h3>
            <p className="text-muted-foreground mb-6">
              {t.contact.prayer.description}
            </p>
            <p className="text-sm text-primary font-medium">
              {t.contact.prayer.confidential}
            </p>
          </div>
        </AnimatedSection>
      </section>

      <Footer />
    </main>
  )
}
