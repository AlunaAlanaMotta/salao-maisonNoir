import { AboutSection } from "./components/AboutSection/AboutSection";
import { BookingSection } from "./components/BookingSection/BookingSection";
import { GallerySection } from "./components/GallerySection/GallerySection";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { ServicesSection } from "./components/ServicesSection/ServicesSection";
import { TestimonialsSection } from "./components/TestimonialsSection/TestimonialsSection";
import { gallery, services, testimonials, whatsappUrl } from "./lib/content";

export default function Home() {
  return (
    <main>
      <HeroSection whatsappUrl={whatsappUrl} />
      <AboutSection />
      <ServicesSection services={services} />
      <GallerySection gallery={gallery} />
      <TestimonialsSection testimonials={testimonials} />
      <BookingSection whatsappUrl={whatsappUrl} />
    </main>
  );
}
