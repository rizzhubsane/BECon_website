"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Instagram, Twitter, Linkedin, Youtube, ExternalLink } from "lucide-react";

const quickLinks = [
  { name: "About BECon", href: "#about" },
  { name: "Events", href: "#events" },
  { name: "Speakers", href: "#speakers" },
  { name: "Timeline", href: "#timeline" },
  { name: "Partners", href: "#partners" },
  { name: "Register", href: "#register" },
];

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0F0C1A]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7A32E0]/50 to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#7A32E0]/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#6F7EEA]/5 rounded-full blur-[150px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7A32E0] to-[#6F7EEA] flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <span className="text-[#E5D6FF] font-bold text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  BECon&apos;26
                </span>
              </div>
            </div>
            <p className="text-[#BBC5F2]/60 text-sm leading-relaxed mb-6">
              IIT Delhi&apos;s flagship entrepreneurship summit, bringing together visionaries, 
              founders, and tech leaders to shape the future of innovation.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg border border-[#7A32E0]/20 bg-[#28145A]/30 flex items-center justify-center text-[#BBC5F2] hover:bg-[#7A32E0]/20 hover:text-[#B488FF] hover:border-[#7A32E0]/50 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#E5D6FF] font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#BBC5F2]/60 hover:text-[#B488FF] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#E5D6FF] font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B488FF] mt-0.5 flex-shrink-0" />
                <span className="text-[#BBC5F2]/60 text-sm">
                  Entrepreneurship Development Cell,<br />
                  IIT Delhi, Hauz Khas,<br />
                  New Delhi - 110016
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B488FF] flex-shrink-0" />
                <a href="mailto:becon@iitd.ac.in" className="text-[#BBC5F2]/60 hover:text-[#B488FF] text-sm transition-colors">
                  becon@iitd.ac.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B488FF] flex-shrink-0" />
                <a href="tel:+919876543210" className="text-[#BBC5F2]/60 hover:text-[#B488FF] text-sm transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </motion.div>

          {/* IIT Delhi */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-[#E5D6FF] font-semibold mb-4">Organized By</h4>
            <div className="p-4 rounded-xl border border-[#7A32E0]/20 bg-[#28145A]/20 backdrop-blur-sm">
              <div className="text-[#E5D6FF] font-semibold mb-1">
                Entrepreneurship Development Cell
              </div>
              <div className="text-[#B488FF] text-sm mb-3">IIT Delhi</div>
              <a
                href="https://iitd.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#BBC5F2]/60 hover:text-[#B488FF] text-sm transition-colors"
              >
                Visit IIT Delhi
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            
            <div className="mt-4 text-[#BBC5F2]/40 text-xs">
              In association with:
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-[#28145A]/30 text-[#BBC5F2]/50 text-xs">
                  FITT IIT Delhi
                </span>
                <span className="px-2 py-1 rounded bg-[#28145A]/30 text-[#BBC5F2]/50 text-xs">
                  Alumni Association
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#7A32E0]/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#BBC5F2]/40 text-sm text-center md:text-left">
              © 2026 BECon - IIT Delhi. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-[#BBC5F2]/40 text-sm">
              <a href="#" className="hover:text-[#B488FF] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#B488FF] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#B488FF] transition-colors">Code of Conduct</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
