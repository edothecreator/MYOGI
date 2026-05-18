import Hero from "@/components/Hero";
import ConceptCards from "@/components/ConceptCards";
import DishCarousel from "@/components/DishCarousel";
import AboutTeaser from "@/components/AboutTeaser";
import MenuTabs from "@/components/MenuTabs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ConceptCards />
      <DishCarousel />
      <AboutTeaser />
      <MenuTabs />
      <Testimonials />
      <CTABanner />
    </>
  );
}
