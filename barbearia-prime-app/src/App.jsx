import './styles/globals.css';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './sections/HeroSection';
import { TrustBarSection } from './sections/TrustBarSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { DifferentialsSection } from './sections/DifferentialsSection';
import { GallerySection } from './sections/GallerySection';
import { ProcessSection } from './sections/ProcessSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { LocationSection } from './sections/LocationSection';
import { FinalCTASection } from './sections/FinalCTASection';
import { FooterSection } from './sections/FooterSection';
import { WhatsAppButton } from './components/common/WhatsAppButton';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrustBarSection />
        <AboutSection />
        <ServicesSection />
        <DifferentialsSection />
        <GallerySection />
        <ProcessSection />
        <TestimonialsSection />
        <LocationSection />
        <FinalCTASection />
      </main>
      <FooterSection />
      <WhatsAppButton />
    </>
  );
}
