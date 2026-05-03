import { PortfolioNavbar } from "@/components/PortfolioNavbar"
import { VideoGeneratorHero } from "@/components/VideoGeneratorHero"
import { FeaturesSection } from "@/components/FeaturesSection"
import { WorkflowSection } from "@/components/WorkflowSection"
import { UseCasesSection } from "@/components/UseCasesSection"
import { FAQSection } from "@/components/FAQSection"
import { CTASection } from "@/components/CTASection"
import { Footer } from "@/components/Footer"

export default function Page() {
  return (
    <main>
      <PortfolioNavbar />
      <VideoGeneratorHero />
      <FeaturesSection />
      <WorkflowSection />
      <UseCasesSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
