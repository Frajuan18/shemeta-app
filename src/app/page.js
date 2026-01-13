// app/page.js
import HeroSection from './components/HeroSection';
import ProductShowcase from './components/ProductShowcase';
import FeaturesSection from './components/FeaturesSection';
import PromotionSection from './components/PromotionSection';
import TestimonialsSection from './components/TestimonialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ProductShowcase />
      <PromotionSection/>
      <TestimonialsSection/>
      <ContactSection/>
      <Footer/>
    </div>
  );
}