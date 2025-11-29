"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Award, Briefcase, Globe, Rocket } from "lucide-react";

const timelineData = [
  {
    year: "2019",
    title: "The Genesis",
    description: "BECon was born with 500 attendees and a vision to foster entrepreneurship at IIT Delhi",
    stats: "500+ Attendees",
    icon: Rocket,
  },
  {
    year: "2020",
    title: "Going Virtual",
    description: "Pivoted to a hybrid model, reaching audiences across 20 countries",
    stats: "20 Countries",
    icon: Globe,
  },
  {
    year: "2021",
    title: "Scaling Heights",
    description: "Launched our first flagship hackathon with ₹10L prize pool",
    stats: "₹10L Prize Pool",
    icon: Award,
  },
  {
    year: "2022",
    title: "Industry Connect",
    description: "Partnered with 30+ Fortune 500 companies for recruitment and mentorship",
    stats: "30+ Partners",
    icon: Briefcase,
  },
  {
    year: "2023",
    title: "Community Growth",
    description: "Built a community of 10,000+ entrepreneurs, founders, and innovators",
    stats: "10K+ Community",
    icon: Users,
  },
  {
    year: "2024",
    title: "Record Breaking",
    description: "Hosted 3000+ attendees with 50+ speakers and ₹40L in prizes",
    stats: "₹40L Prizes",
    icon: TrendingUp,
  },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C1A] via-[#28145A]/20 to-[#0F0C1A]" />
      
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #7A32E0 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6F7EEA]/20 border border-[#6F7EEA]/30 text-[#B488FF] text-sm mb-6">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Impact Through Years
          </h2>
          <p className="max-w-2xl mx-auto text-[#BBC5F2]/70">
            A legacy of innovation, inspiration, and impact that continues to grow
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7A32E0] to-transparent hidden md:block" />
          
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:flex-row`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className={`inline-block rounded-2xl border border-[#7A32E0]/20 bg-[#28145A]/30 backdrop-blur-sm p-6 transition-all duration-300 hover:border-[#7A32E0]/50 hover:bg-[#28145A]/50 ${index % 2 === 0 ? "md:mr-0" : "md:ml-0"}`}>
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      <span className="text-3xl font-bold bg-gradient-to-r from-[#7A32E0] to-[#B488FF] bg-clip-text text-transparent">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-[#E5D6FF] mb-2">{item.title}</h3>
                    <p className="text-[#BBC5F2]/70 text-sm mb-3 max-w-sm">{item.description}</p>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#7A32E0]/20 text-[#B488FF] text-xs font-medium">
                      {item.stats}
                    </span>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7A32E0] to-[#6F7EEA] p-0.5">
                    <div className="w-full h-full rounded-full bg-[#0F0C1A] flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-[#B488FF]" />
                    </div>
                  </div>
                  {/* Pulse Effect */}
                  <div className="absolute inset-0 rounded-full bg-[#7A32E0]/30 animate-ping" style={{ animationDuration: "2s" }} />
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "15,000+", label: "Total Attendees" },
            { value: "150+", label: "Speakers" },
            { value: "₹1Cr+", label: "Total Prize Pool" },
            { value: "50+", label: "Partner Companies" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl border border-[#7A32E0]/20 bg-[#28145A]/20 backdrop-blur-sm"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#B488FF] to-[#6F7EEA] bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-[#BBC5F2]/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
