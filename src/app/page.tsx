import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TestDescript from "@/components/TestDescript";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import WhyUsSection from "@/components/WhyUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import LineButton from "@/components/LineButton";
import { projects } from "@/data/projects";

export const revalidate = 3600;

export default function Home() {
  const categories = Array.from(
    new Set(projects.map((p) => p.category || p.tag).filter(Boolean))
  ) as string[];

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <TestDescript />
        <ServicesSection />
        <ProcessSection />
        
        <PortfolioSection 
          supabaseProjects={projects} 
          categories={categories} 
        />
        
        <WhyUsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
      <LineButton />
    </>
  );
}
