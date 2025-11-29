"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";

export default function CTASection() {
  return (
    <section id="register" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C1A] via-[#28145A] to-[#0F0C1A]" />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7A32E0]/30 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#6F7EEA]/30 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "1s" }} />
      
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(122, 50, 224, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(122, 50, 224, 0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#7A32E0]/30 border border-[#7A32E0]/50 text-[#B488FF] text-sm mb-8">
            Limited Seats Available
          </span>
          
          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-[#E5D6FF] mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Be Part of India&apos;s Largest
            <br />
            <span className="bg-gradient-to-r from-[#B488FF] via-[#7A32E0] to-[#6F7EEA] bg-clip-text text-transparent">
              Deep-Tech Revolution
            </span>
          </h2>
          
          <p className="max-w-2xl mx-auto text-lg text-[#BBC5F2]/80 mb-10">
            Join 3000+ visionaries, founders, investors, and tech enthusiasts for three days 
            of groundbreaking ideas, connections, and opportunities that will shape the future.
          </p>
          
          {/* Event Details */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#28145A]/50 border border-[#7A32E0]/20">
              <Calendar className="w-4 h-4 text-[#B488FF]" />
              <span className="text-[#E5D6FF] text-sm">January 15-17, 2026</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#28145A]/50 border border-[#7A32E0]/20">
              <MapPin className="w-4 h-4 text-[#B488FF]" />
              <span className="text-[#E5D6FF] text-sm">IIT Delhi Campus</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#28145A]/50 border border-[#7A32E0]/20">
              <Users className="w-4 h-4 text-[#B488FF]" />
              <span className="text-[#E5D6FF] text-sm">3000+ Attendees</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-gradient-to-r from-[#7A32E0] to-[#6F7EEA] hover:from-[#6F7EEA] hover:to-[#7A32E0] text-white px-10 py-7 text-lg rounded-full transition-all duration-300 shadow-[0_0_40px_rgba(122,50,224,0.5)] hover:shadow-[0_0_60px_rgba(122,50,224,0.7)]"
            >
              Register Now - Free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-10 py-7 text-lg rounded-full border-[#7A32E0]/50 text-[#E5D6FF] hover:bg-[#7A32E0]/20 hover:border-[#7A32E0] transition-all duration-300 backdrop-blur-sm"
            >
              Become a Sponsor
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 text-[#BBC5F2]/60 text-sm">
            <span>✓ Free Entry</span>
            <span>✓ Networking Opportunities</span>
            <span>✓ Certificate of Participation</span>
            <span>✓ Exclusive Merch</span>
          </div>
        </motion.div>
        
        {/* Countdown Timer Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <p className="text-center text-[#BBC5F2]/60 text-sm mb-6">Event starts in</p>
          <div className="flex justify-center gap-4">
            {[
              { value: "120", label: "Days" },
              { value: "08", label: "Hours" },
              { value: "45", label: "Minutes" },
              { value: "30", label: "Seconds" },
            ].map((item, index) => (
              <div
                key={index}
                className="w-20 md:w-24 text-center p-4 rounded-2xl border border-[#7A32E0]/30 bg-[#28145A]/30 backdrop-blur-sm"
              >
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#B488FF] to-[#6F7EEA] bg-clip-text text-transparent">
                  {item.value}
                </div>
                <div className="text-[#BBC5F2]/50 text-xs mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
