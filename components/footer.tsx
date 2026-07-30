"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook } from "lucide-react"
import { Instagram } from "lucide-react"
import { Youtube } from "lucide-react"
import { Mail } from "lucide-react"
import { MapPin } from "lucide-react"
import { Phone } from "lucide-react"
import { useLanguage } from "./language-provider"

export function Footer() {
  const { lang, t } = useLanguage()

  const quickLinks = [
    { href: "/about", label: lang === "fr" ? "À propos" : "About Us" },
    { href: "/programs", label: lang === "fr" ? "Programmes" : "Programs" },
    { href: "/schedule", label: lang === "fr" ? "Programme" : "Schedule" },
    { href: "/events", label: lang === "fr" ? "Événements" : "Events" },
    { href: "/contact", label: "Contact" },
  ]

  const programs = [
    { href: "/programs#evangelization", label: lang === "fr" ? "Évangélisation" : "Evangelization" },
    { href: "/programs#social-actions", label: lang === "fr" ? "Actions Sociales" : "Social Actions" },
    { href: "/programs#reintegration", label: lang === "fr" ? "Réinsertion" : "Reintegration" },
    { href: "/programs#economic", label: lang === "fr" ? "Initiatives Économiques" : "Economic Initiatives" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand & Mission */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-white border-2 border-accent/20">
                <Image
                  src="/images/logo.jpg"
                  alt="SGCC Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif font-semibold text-sm">
                  Spiritual Gravity Center Church
                </p>
                <p className="text-sm text-primary-foreground/70">SGCC</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-4">
              {lang === "fr"
                ? "Révéler Jésus-Christ et Ses œuvres accomplies. Chaque personne née de nouveau vit une vie spirituellement et physiquement équilibrée."
                : "Revealing Jesus Christ and His accomplished works. Every born-again person lives a spiritually and physically balanced life."
              }
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">{lang === "fr" ? "Liens Rapides" : "Quick Links"}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">{lang === "fr" ? "Nos Programmes" : "Our Programs"}</h3>
            <ul className="space-y-2">
              {programs.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">{lang === "fr" ? "Contactez-nous" : "Contact Us"}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/80">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent" />
                <span>Commune MUKAZA, Quartier Kabondo, Avenue Rukonwe n°2<br />Bujumbura, Burundi</span>
              </li>
              <li className="flex flex-col gap-2 text-sm text-primary-foreground/80 pl-8 relative">
                <Phone className="w-5 h-5 absolute left-0 top-0 text-accent" />
                <span>+257 61 13 13 13</span>
                <span>+257 69 95 05 60</span>
                <span>+257 79 64 10 29</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Mail className="w-5 h-5 flex-shrink-0 text-accent" />
                <span>info@spiritualgravitycenterchurch.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            &copy; {new Date().getFullYear()} Spiritual Gravity Center Church. {lang === "fr" ? "Tous droits réservés." : "All rights reserved."}
          </p>
          <p className="text-sm text-primary-foreground/60 text-center">
            &ldquo;{lang === "fr" ? "Car en lui ont été créées toutes les choses" : "For by Him all things were created"}&rdquo; - Colossiens 1:16
          </p>
        </div>
      </div>
    </footer>
  )
}
