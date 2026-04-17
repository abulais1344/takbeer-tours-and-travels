import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PackagePreview } from "@/components/PackagePreview";
import { packages } from "@/data/packages";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <PackagePreview packages={packages} />
      <TestimonialsSection />
    </div>
  );
}
