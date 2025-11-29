"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const speakers = [
  {
    name: "Dr. Arvind Gupta",
    role: "Founder & CEO",
    company: "DeepMind India",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
    topic: "The Future of AGI",
    year: "2025",
  },
  {
    name: "Priya Sharma",
    role: "Managing Director",
    company: "Sequoia Capital",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    topic: "Investing in Deep Tech",
    year: "2025",
  },
  {
    name: "Rajesh Kumar",
    role: "CTO",
    company: "ISRO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    topic: "Space Tech Revolution",
    year: "2024",
  },
  {
    name: "Dr. Anita Desai",
    role: "Chief Scientist",
    company: "Google Research",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    topic: "Quantum ML Breakthroughs",
    year: "2024",
  },
  {
    name: "Vikram Patel",
    role: "Founder",
    company: "Innovate Labs",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    topic: "Building Unicorns",
    year: "2023",
  },
  {
    name: "Dr. Meera Singh",
    role: "Professor",
    company: "IIT Delhi",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
    topic: "AI Ethics & Governance",
    year: "2023",
  },
];

export default function SpeakersSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const itemsPerView = 3;
  const maxIndex = Math.max(0, speakers.length - itemsPerView);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section id="speakers" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0F0C1A]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7A32E0]/10 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#7A32E0]/20 border border-[#7A32E0]/30 text-[#B488FF] text-sm mb-6">
            Past Luminaries
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Speakers Who Inspired
          </h2>
          <p className="max-w-2xl mx-auto text-[#BBC5F2]/70">
            Industry titans and thought leaders who have graced our stage and shaped the future of entrepreneurship
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              initial={false}
              animate={{ x: `-${currentIndex * (100 / itemsPerView + 2)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {speakers.map((speaker, index) => (
                <motion.div
                  key={index}
                  className="min-w-[calc(33.333%-16px)] flex-shrink-0"
                  initial={{ opacity: 0.5, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="group relative rounded-2xl border border-[#7A32E0]/20 bg-gradient-to-b from-[#28145A]/40 to-[#0F0C1A]/40 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-[#7A32E0]/50">
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C1A] via-transparent to-transparent z-10" />
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button className="w-8 h-8 rounded-full bg-[#7A32E0]/80 backdrop-blur-sm flex items-center justify-center hover:bg-[#7A32E0] transition-colors">
                          <Linkedin className="w-4 h-4 text-white" />
                        </button>
                        <button className="w-8 h-8 rounded-full bg-[#7A32E0]/80 backdrop-blur-sm flex items-center justify-center hover:bg-[#7A32E0] transition-colors">
                          <Twitter className="w-4 h-4 text-white" />
                        </button>
                      </div>
                      <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#6F7EEA]/80 backdrop-blur-sm text-white text-xs">
                        {speaker.year}
                      </span>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-[#E5D6FF] mb-1">{speaker.name}</h3>
                      <p className="text-[#B488FF] text-sm mb-1">{speaker.role}</p>
                      <p className="text-[#BBC5F2]/60 text-sm mb-4">{speaker.company}</p>
                      <div className="pt-4 border-t border-[#7A32E0]/20">
                        <p className="text-[#BBC5F2]/80 text-sm italic">&quot;{speaker.topic}&quot;</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border-[#7A32E0]/30 bg-[#28145A]/30 hover:bg-[#7A32E0]/20 hover:border-[#7A32E0] text-[#B488FF]"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-8 bg-[#7A32E0]"
                      : "bg-[#7A32E0]/30 hover:bg-[#7A32E0]/50"
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border-[#7A32E0]/30 bg-[#28145A]/30 hover:bg-[#7A32E0]/20 hover:border-[#7A32E0] text-[#B488FF]"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
