import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { MissionVisionSection } from "@/components/home/mission-vision-section"
import { OrganigramSection } from "@/components/home/organigram-section"
import { PillarsSection } from "@/components/home/pillars-section"
import { ActivitiesSection } from "@/components/home/activities-section"
import { SchedulePreview } from "@/components/home/schedule-preview"
import { SocialImpactSection } from "@/components/home/social-impact-section"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MissionVisionSection />
      <PillarsSection />
      <OrganigramSection />
      <ActivitiesSection />
      <SchedulePreview />
      <SocialImpactSection />
      <CtaSection />
      <Footer />
    </main>
  )
}
