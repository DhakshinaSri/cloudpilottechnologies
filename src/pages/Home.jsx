import HeroSection from "@/components/home-components/HeroSection";
import ServiceIntro from "@/components/home-components/ServiceIntro";
import CTASection from "@/components/home-components/CTASection";

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <ServiceIntro />
      <CTASection />
    </div>
  );
}