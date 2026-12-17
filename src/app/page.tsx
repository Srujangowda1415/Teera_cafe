import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { MenuSection } from "@/components/MenuSection";
import { GallerySection } from "@/components/GallerySection";
import { ReservationSection } from "@/components/ReservationSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <main className="w-full overflow-x-clip">
        <HeroSection />
        <BrandStorySection />
        <ExperienceSection />
        <MenuSection />
        <GallerySection />
        <ReservationSection />
        <LocationSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}
