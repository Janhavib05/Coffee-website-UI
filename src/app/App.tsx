import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { RecipesSection } from './components/RecipesSection';
import { BrewingTips } from './components/BrewingTips';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <RecipesSection />
      <BrewingTips />
      <Testimonials />
      <Footer />
    </div>
  );
}