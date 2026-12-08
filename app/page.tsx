import {
  BehindSection,
  CompaniesSection,
  ContactSection,
  FirstVisitSection,
  HelpSection,
  HeroSection,
  NotesSection,
  PhilosophySection,
  TreatmentsSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PhilosophySection />
      <TreatmentsSection />
      <FirstVisitSection />
      <CompaniesSection />
      <BehindSection />
      <NotesSection />
      <HelpSection />
      <ContactSection />
    </>
  );
}
