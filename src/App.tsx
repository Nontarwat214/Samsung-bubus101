/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { TargetCustomerSection } from './components/TargetCustomerSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { PreOrderModal } from './components/PreOrderModal';
import { StoreLocatorModal } from './components/StoreLocatorModal';

export default function App() {
  const [preOrderOpen, setPreOrderOpen] = useState(false);
  const [storeLocatorOpen, setStoreLocatorOpen] = useState(false);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-white selection:bg-purple-500 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Top Header Bar */}
      <Header
        onOpenPreOrder={() => setPreOrderOpen(true)}
        onOpenStoreLocator={() => setStoreLocatorOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Sections Stack in Required Order */}
      <main>
        {/* SECTION 1: HERO SECTION */}
        <HeroSection
          onPreOrder={() => setPreOrderOpen(true)}
          onExploreAI={() => handleScrollToSection('features')}
        />

        {/* SECTION 2: PRODUCT HIGHLIGHTS & INFORMATION */}
        <HighlightsSection
          onPreOrder={() => setPreOrderOpen(true)}
        />

        {/* SECTION 3: TARGET CUSTOMER & USE CASES */}
        <TargetCustomerSection
          onPreOrder={() => setPreOrderOpen(true)}
        />

        {/* SECTION 4: CALL TO ACTION (CTA SECTION) */}
        <CtaSection
          onBuyNow={() => setPreOrderOpen(true)}
          onFindStore={() => setStoreLocatorOpen(true)}
        />
      </main>

      {/* SECTION 5: FOOTER WITH EDUCATIONAL DISCLAIMER */}
      <Footer
        onScrollToSection={handleScrollToSection}
        onOpenStoreLocator={() => setStoreLocatorOpen(true)}
      />

      {/* Pre-Order Checkout Modal */}
      <PreOrderModal
        isOpen={preOrderOpen}
        onClose={() => setPreOrderOpen(false)}
      />

      {/* Store Locator Modal */}
      <StoreLocatorModal
        isOpen={storeLocatorOpen}
        onClose={() => setStoreLocatorOpen(false)}
      />

    </div>
  );
}
