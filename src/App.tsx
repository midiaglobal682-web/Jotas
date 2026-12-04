/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { HighlightsSection } from './components/HighlightsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { FinalCtaSection } from './components/FinalCtaSection';

export default function App() {
  return (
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
    </div>
  );
}
