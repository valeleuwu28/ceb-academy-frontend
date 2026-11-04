import { PublicNavbar } from "../components/PublicNavbar";
import { HeroSection } from "../components/HeroSection";
import { PublicCoursesSection } from "../components/PublicCoursesSection";
import { AboutSection } from "../components/AboutSection";
import { BenefitsSection } from "../components/BenefitsSection";
import { LocationSection } from "../components/LocationSection";
import { PublicFooter } from "../components/PublicFooter";

export function LandingPage() {
  return (
    <>
      <PublicNavbar />
      <main>
        <HeroSection />
        <PublicCoursesSection />
        <AboutSection />
        <BenefitsSection />
        <LocationSection />
      </main>
      <PublicFooter />
    </>
  );
}
