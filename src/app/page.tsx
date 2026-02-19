import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ImpactNumbers } from "@/components/ImpactNumbers";
import { Recognition } from "@/components/Recognition";
import { ThoughtLeadership } from "@/components/ThoughtLeadership";
import { WhatIBuild } from "@/components/WhatIBuild";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { CareerTimeline } from "@/components/CareerTimeline";
import { SecurityPhilosophy } from "@/components/SecurityPhilosophy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <ImpactNumbers />
      <Recognition />
      <ThoughtLeadership />
      <WhatIBuild />
      <FeaturedProjects />
      <CareerTimeline />
      <SecurityPhilosophy />
      <Contact />
      <Footer />
    </div>
  );
}
