"use client";

import { motion } from "framer-motion";

const partners = {
  title: [
    { name: "Google", logo: "G" },
    { name: "Microsoft", logo: "M" },
    { name: "Amazon", logo: "A" },
    { name: "Meta", logo: "M" },
  ],
  platinum: [
    { name: "Sequoia", logo: "S" },
    { name: "Accel", logo: "A" },
    { name: "Tiger Global", logo: "T" },
    { name: "SoftBank", logo: "S" },
    { name: "Andreessen", logo: "A" },
    { name: "Lightspeed", logo: "L" },
  ],
  gold: [
    { name: "Flipkart", logo: "F" },
    { name: "Razorpay", logo: "R" },
    { name: "Zerodha", logo: "Z" },
    { name: "CRED", logo: "C" },
    { name: "Swiggy", logo: "S" },
    { name: "Zomato", logo: "Z" },
    { name: "PhonePe", logo: "P" },
    { name: "Paytm", logo: "P" },
  ],
};

export default function PartnersSection() {
  return (
    <section id="partners" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C1A] via-[#28145A]/20 to-[#0F0C1A]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#7A32E0]/20 border border-[#7A32E0]/30 text-[#B488FF] text-sm mb-6">
            Our Collaborators
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Partners & Sponsors
          </h2>
          <p className="max-w-2xl mx-auto text-[#BBC5F2]/70">
            Backed by industry leaders who believe in the power of entrepreneurship
          </p>
        </motion.div>

        {/* Title Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-center text-sm font-medium text-[#B488FF] mb-6 uppercase tracking-wider">
            Title Partners
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {partners.title.map((partner, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <div className="w-40 h-24 rounded-2xl border border-[#7A32E0]/30 bg-gradient-to-br from-[#28145A]/50 to-[#0F0C1A]/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:border-[#7A32E0] hover:shadow-[0_0_30px_rgba(122,50,224,0.3)]">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-[#B488FF] to-[#6F7EEA] bg-clip-text text-transparent">
                      {partner.logo}
                    </div>
                    <div className="text-[#BBC5F2]/60 text-xs mt-1">{partner.name}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Platinum Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="text-center text-sm font-medium text-[#B488FF]/70 mb-6 uppercase tracking-wider">
            Platinum Partners
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {partners.platinum.map((partner, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="w-32 h-20 rounded-xl border border-[#7A32E0]/20 bg-[#28145A]/30 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:border-[#7A32E0]/50"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#BBC5F2]/60">{partner.logo}</div>
                  <div className="text-[#BBC5F2]/40 text-xs mt-0.5">{partner.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gold Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-center text-sm font-medium text-[#B488FF]/50 mb-6 uppercase tracking-wider">
            Gold Partners
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {partners.gold.map((partner, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="w-28 h-16 rounded-lg border border-[#7A32E0]/10 bg-[#28145A]/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:border-[#7A32E0]/30"
              >
                <div className="text-center">
                  <div className="text-xl font-bold text-[#BBC5F2]/40">{partner.logo}</div>
                  <div className="text-[#BBC5F2]/30 text-xs">{partner.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Become a Partner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-[#BBC5F2]/60 mb-4">Interested in partnering with BECon&apos;26?</p>
          <button className="px-6 py-3 rounded-full border border-[#7A32E0]/50 text-[#B488FF] hover:bg-[#7A32E0]/20 hover:border-[#7A32E0] transition-all duration-300">
            Become a Partner
          </button>
        </motion.div>
      </div>
    </section>
  );
}
