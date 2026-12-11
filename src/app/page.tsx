import Hero from "@/components/home/Hero";
import ValueStrip from "@/components/home/ValueStrip";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandStory from "@/components/home/BrandStory";
import Collections from "@/components/home/Collections";
import VarunShowcase from "@/components/home/VarunShowcase";
import QualitySection from "@/components/home/QualitySection";
import DistributorSection from "@/components/home/DistributorSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <CategorySection />
      <FeaturedProducts />
      <BrandStory />
      <Collections />
      <VarunShowcase />
      <QualitySection />
      <DistributorSection />
    </>
  );
}
