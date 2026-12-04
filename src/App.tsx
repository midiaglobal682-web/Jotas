/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartDrawer } from './components/CartDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingCartButton } from './components/FloatingCartButton';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { ProductCustomizeModal } from './components/ProductCustomizeModal';
import { CartProvider } from './context/CartContext';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) {
        ScrollTrigger.refresh();
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0A0908] text-[#F5F2EB]">
        <Header />
        <main>
          <HeroSection />
          <MenuSection />
          <HighlightsSection />
          <ExperienceSection />
          <GallerySection />
          <LocationSection />
          <FinalCtaSection />
        </main>
        <FloatingCartButton />
        <ProductCustomizeModal />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
