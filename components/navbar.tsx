"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useLanguage } from "./language-provider"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/galerie", label: "Galerie" },
  { href: "/schedule", label: "Schedule" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { lang, setLang } = useLanguage()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-black/10 backdrop-blur-sm"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className={cn(
              "relative w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all border-2 border-accent/20",
              isScrolled ? "bg-background" : "bg-white/10 backdrop-blur-sm"
            )}>
              <Image
                src="/images/logo.jpg"
                alt="SGCC Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className={cn(
                "font-serif font-semibold text-sm leading-tight transition-colors uppercase",
                isScrolled ? "text-foreground" : "text-white [text-shadow:_0_1px_3px_rgba(0,0,0,0.3)] uppercase"
              )}>
                Spiritual Gravity  Center church
              </p>
              <p className={cn(
                "text-xs leading-tight transition-colors",
                isScrolled ? "text-muted-foreground" : "text-white/80 [text-shadow:_0_1px_2px_rgba(0,0,0,0.3)]"
              )}>

                SGCC
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  isScrolled
                    ? pathname === link.href
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    : pathname === link.href
                      ? "text-white bg-white/20"
                      : "text-white/90 hover:text-white hover:bg-white/10 [text-shadow:_0_1px_2px_rgba(0,0,0,0.2)]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className={cn(
                "rounded-xl transition-all",
                isScrolled
                  ? "border-border text-foreground"
                  : "border-white/40 text-white hover:bg-white/10 hover:border-white/60"
              )}
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button
              asChild
              className={cn(
                "rounded-xl transition-all",
                isScrolled
                  ? "bg-primary hover:bg-primary/90"
                  : "bg-white text-primary hover:bg-white/90"
              )}
            >
              <Link href="/events">Join Us</Link>
            </Button>
            <div className="flex items-center gap-2 border-l border-border/50 ml-2 pl-4">
              <button
                onClick={() => setLang("fr")}
                className={cn(
                  "text-xs font-bold transition-all px-2 py-1 rounded",
                  lang === "fr"
                    ? (isScrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary")
                    : (isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white")
                )}
              >
                FR
              </button>
              <button
                onClick={() => setLang("en")}
                className={cn(
                  "text-xs font-bold transition-all px-2 py-1 rounded",
                  lang === "en"
                    ? (isScrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary")
                    : (isScrolled ? "text-muted-foreground hover:text-foreground" : "text-white/70 hover:text-white")
                )}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              isScrolled ? "hover:bg-secondary" : "hover:bg-white/10"
            )}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-xl text-base font-medium transition-colors",
                    pathname === link.href
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                <Button asChild variant="outline" className="rounded-xl w-full">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
                <Button asChild className="rounded-xl w-full bg-primary hover:bg-primary/90">
                  <Link href="/events">Join Us</Link>
                </Button>
                <div className="flex items-center justify-between px-4 mt-4 pt-4 border-t border-border">
                  <span className="text-sm font-medium text-muted-foreground">Language / Langue</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setLang("fr")}
                      className={cn(
                        "text-xs font-bold transition-all px-3 py-2 rounded-lg",
                        lang === "fr" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                      )}
                    >
                      FR
                    </button>
                    <button
                      onClick={() => setLang("en")}
                      className={cn(
                        "text-xs font-bold transition-all px-3 py-2 rounded-lg",
                        lang === "en" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                      )}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
