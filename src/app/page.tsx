"use client";

import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SpeakersSection from "@/components/SpeakersSection";
import TimelineSection from "@/components/TimelineSection";
import EventsSection from "@/components/EventsSection";
import PartnersSection from "@/components/PartnersSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0F0C1A] overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <EventsSection />
      <SpeakersSection />
      <TimelineSection />
      <PartnersSection />
      <CTASection />
      <Footer />
    </main>
  );
}