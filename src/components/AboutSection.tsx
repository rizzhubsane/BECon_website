"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Globe, Lightbulb, Target, Zap } from "lucide-react";

const focusAreas = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Exploring cutting-edge AI technologies and their entrepreneurial applications",
    gradient: "from-[#7A32E0] to-[#B488FF]",
  },
  {
    icon: Rocket,
    title: "Deep Tech Startups",
    description: "Building ventures at the frontier of science and technology",
    gradient: "from-[#6F7EEA] to-[#7A32E0]",
  },
  {
    icon: Globe,
    title: "Global Innovation",
    description: "India's role in shaping the future of worldwide technological advancement",
    gradient: "from-[#B488FF] to-[#6F7EEA]",
  },
  {
    icon: Lightbulb,
    title: "Quantum Computing",
    description: "Harnessing quantum mechanics for revolutionary computational power",
    gradient: "from-[#7A32E0] to-[#6F7EEA]",
  },
  {
    icon: Target,
    title: "Sustainable Tech",
    description: "Technology-driven solutions for climate and environmental challenges",
    gradient: "from-[#6F7EEA] to-[#B488FF]",
  },
  {
    icon: Zap,
    title: "Robotics & Automation",
    description: "Next-generation robotics transforming industries and daily life",
    gradient: "from-[#B488FF] to-[#7A32E0]",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C1A] via-[#28145A]/30 to-[#0F0C1A]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7A32E0]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7A32E0]/50 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* About BECon */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#7A32E0]/20 border border-[#7A32E0]/30 text-[#B488FF] text-sm mb-6">
            About The Summit
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF] mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            What is BECon?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-[#BBC5F2]/80 leading-relaxed">
            BECon (Business & Entrepreneurship Convention) is IIT Delhi&apos;s flagship entrepreneurship summit, 
            bringing together the brightest minds in technology, innovation, and business. Since its inception, 
            BECon has been the launchpad for groundbreaking ideas and the meeting point for visionaries who 
            dare to transform the world.
          </p>
        </motion.div>

        {/* Theme Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative mb-24"
        >
          <div className="relative rounded-3xl border border-[#7A32E0]/30 bg-gradient-to-br from-[#28145A]/50 to-[#0F0C1A]/50 backdrop-blur-xl p-8 md:p-12 overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#7A32E0]/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#6F7EEA]/20 rounded-full blur-[80px]" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7A32E0] to-[#6F7EEA] flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-[#B488FF] text-sm font-medium uppercase tracking-wider">Theme 2026</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Engineering the Mind of Machines
              </h3>
              <p className="text-xl text-[#B488FF] mb-6">Crafted in India for the World</p>
              
              <p className="text-[#BBC5F2]/80 leading-relaxed max-w-4xl">
                This year&apos;s theme explores India&apos;s pivotal role in the global AI revolution. As the world 
                stands at the cusp of an intelligence explosion, Indian entrepreneurs and technologists are 
                uniquely positioned to architect the cognitive infrastructure of tomorrow. From building 
                foundational AI models to creating ethical frameworks for machine consciousness, we celebrate 
                the innovators who are engineering not just technology, but the very essence of artificial minds.
              </p>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { number: "01", title: "Intelligence", desc: "Building cognitive architectures" },
                  { number: "02", title: "Innovation", desc: "Disrupting global paradigms" },
                  { number: "03", title: "Impact", desc: "Transforming billions of lives" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <span className="text-4xl font-bold text-[#7A32E0]/30">{item.number}</span>
                    <div>
                      <h4 className="text-[#E5D6FF] font-semibold mb-1">{item.title}</h4>
                      <p className="text-[#BBC5F2]/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6F7EEA]/20 border border-[#6F7EEA]/30 text-[#B488FF] text-sm mb-6">
            Key Focus Areas
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Domains We Explore
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="relative rounded-2xl border border-[#7A32E0]/20 bg-[#28145A]/30 backdrop-blur-sm p-6 h-full transition-all duration-300 hover:border-[#7A32E0]/50 hover:bg-[#28145A]/50 overflow-hidden">
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${area.gradient} rounded-full blur-[60px] opacity-30`} />
                </div>
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${area.gradient} p-0.5 mb-4`}>
                    <div className="w-full h-full rounded-xl bg-[#0F0C1A] flex items-center justify-center">
                      <area.icon className="w-6 h-6 text-[#B488FF]" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-[#E5D6FF] mb-2">{area.title}</h3>
                  <p className="text-[#BBC5F2]/70 text-sm leading-relaxed">{area.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
