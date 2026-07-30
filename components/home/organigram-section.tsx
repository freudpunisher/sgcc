"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { AnimatedSection } from "@/hooks/use-scroll-animation"
import { Button } from "@/components/ui/button"
import { FileText, Maximize2 } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

export function OrganigramSection() {
    const { lang, t } = useLanguage()

    // Define the structure based on the image
    const levels = {
        top: t.organigram.items[0], // Assemblée Générale
        middle: t.organigram.items[1], // Conseil Pastoral
        exec: t.organigram.items[2], // Comité Exécutif
        arbitrage: t.organigram.items[3], // Conseil d’arbitrage
        departments: t.organigram.departments
    }

    return (
        <section className="py-20 lg:py-28 bg-secondary/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4 uppercase tracking-tight">
                        {t.organigram.title}
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                </AnimatedSection>

                {/* Official Organigram Photo */}
                <div className="relative flex flex-col items-center">
                    <AnimatedSection animation="fade-up" delay={200} className="w-full max-w-5xl">
                        <Dialog>
                            <DialogTrigger asChild>
                                <button className="w-full relative group rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl transition-all duration-500 hover:border-primary/40 hover:scale-[1.01]">
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors z-10" />
                                    <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                                            <Maximize2 className="w-5 h-5 text-primary" />
                                        </div>
                                    </div>
                                    <Image
                                        src="/images/organigram.jpg"
                                        alt="SGCC Official Organigram"
                                        width={1200}
                                        height={800}
                                        className="w-full h-auto object-contain"
                                        priority
                                    />
                                    <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-20">
                                        <p className="text-white text-sm font-medium flex items-center justify-center gap-2">
                                            <Maximize2 className="w-4 h-4" />
                                            {lang === "fr" ? "Cliquez pour agrandir" : "Click to enlarge"}
                                        </p>
                                    </div>
                                </button>
                            </DialogTrigger>
                            <DialogContent className="max-w-[95vw] w-full max-h-[95vh] h-full p-0 overflow-auto bg-white border-none shadow-none">
                                <div className="min-w-full p-4 sm:p-8">
                                    <Image
                                        src="/images/organigram.jpg"
                                        alt="Official Organigram Large View"
                                        width={2400}
                                        height={1600}
                                        className="w-full h-auto max-w-none cursor-zoom-out"
                                        onClick={(e) => {
                                            // Close dialog on click - next/image doesn't have an easy way to trigger dialog close
                                            // but standard UX is okay with standard close button
                                        }}
                                    />
                                </div>
                            </DialogContent>
                        </Dialog>
                    </AnimatedSection>

                    <AnimatedSection animation="fade-up" delay={400} className="mt-12 text-center">
                        <p className="text-muted-foreground italic flex items-center justify-center gap-2">
                            <FileText className="w-5 h-5 text-primary" />
                            {lang === "fr"
                                ? "Organigramme  du Spiritual Gravity Center Church"
                                : "Official governing bodies organigram of the Spiritual Gravity Center Church"}
                        </p>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}
