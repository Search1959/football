/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import EventInfoSection from "./components/EventInfoSection";
import TournamentHighlight from "./components/TournamentHighlight";
import MembersSection from "./components/MembersSection";
import WhyAttendSection from "./components/WhyAttendSection";
import LocationSection from "./components/LocationSection";
import WhatsAppQuickSection from "./components/WhatsAppQuickSection";
import SocialShareSection from "./components/SocialShareSection";
import Footer from "./components/Footer";
import PosterModal from "./components/PosterModal";
import StickyBottomMobileBar from "./components/StickyBottomMobileBar";
import FloatingWhatsAppDrawer from "./components/FloatingWhatsAppDrawer";

export default function App() {
  const [posterModalOpen, setPosterModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Sticky Top Header */}
      <Navbar onOpenPosterModal={() => setPosterModalOpen(true)} />

      <main>
        {/* Section 1: Hero */}
        <HeroSection onOpenPosterModal={() => setPosterModalOpen(true)} />

        {/* Section 2: Event Information */}
        <EventInfoSection />

        {/* Section 3: Tournament Highlight */}
        <TournamentHighlight onOpenPosterModal={() => setPosterModalOpen(true)} />

        {/* Section 4 & 5: Active Members Directory Grid */}
        <MembersSection />

        {/* Section 6: Why Attend / Key Features */}
        <WhyAttendSection />

        {/* Section 7: Location & Maps */}
        <LocationSection />

        {/* Section 8: Quick WhatsApp Direct Connect */}
        <WhatsAppQuickSection />

        {/* Section 9: Social Media Sharing */}
        <SocialShareSection />
      </main>

      {/* Section 10: Footer */}
      <Footer onOpenPosterModal={() => setPosterModalOpen(true)} />

      {/* Interactive Poster Reference Modal */}
      <PosterModal
        isOpen={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
      />

      {/* UX Feature: Floating WhatsApp Member Selector */}
      <FloatingWhatsAppDrawer />

      {/* UX Feature: Sticky Bottom Mobile Contact Bar */}
      <StickyBottomMobileBar />
    </div>
  );
}
