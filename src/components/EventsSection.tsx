"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Users, Trophy, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "HackMatrix",
    category: "Hackathon",
    description: "48-hour deep-tech hackathon with challenges from industry giants",
    date: "Jan 15-17, 2026",
    duration: "48 Hours",
    participants: "500+ Teams",
    prize: "₹15,00,000",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    title: "Pitch Perfect",
    category: "Competition",
    description: "Pitch your startup to top VCs and win funding opportunities",
    date: "Jan 16, 2026",
    duration: "1 Day",
    participants: "100+ Startups",
    prize: "₹10,00,000",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    title: "AI Summit",
    category: "Conference",
    description: "Keynotes and panels on the future of artificial intelligence",
    date: "Jan 15, 2026",
    duration: "Full Day",
    participants: "1000+ Seats",
    prize: "Exclusive Access",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    title: "B-Plan Challenge",
    category: "Competition",
    description: "Present your business plan to industry experts and mentors",
    date: "Jan 16, 2026",
    duration: "1 Day",
    participants: "200+ Teams",
    prize: "₹5,00,000",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    title: "Founder Fireside",
    category: "Networking",
    description: "Intimate sessions with successful founders and investors",
    date: "Jan 15-17, 2026",
    duration: "Multiple Sessions",
    participants: "300 Seats",
    prize: "Mentorship",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop",
    featured: false,
  },
  {
    title: "Tech Expo",
    category: "Exhibition",
    description: "Showcase of cutting-edge technologies from startups and labs",
    date: "Jan 15-17, 2026",
    duration: "3 Days",
    participants: "50+ Exhibitors",
    prize: "Best Exhibit Award",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    featured: false,
  },
];

export default function EventsSection() {
  const featuredEvent = events.find((e) => e.featured);
  const otherEvents = events.filter((e) => !e.featured);

  return (
    <section id="events" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0F0C1A]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#7A32E0]/50 to-transparent" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-[#6F7EEA]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-[#7A32E0]/10 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#7A32E0]/20 border border-[#7A32E0]/30 text-[#B488FF] text-sm mb-6">
            What&apos;s Happening
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Events & Competitions
          </h2>
          <p className="max-w-2xl mx-auto text-[#BBC5F2]/70">
            Three days packed with transformative experiences, competitions, and networking opportunities
          </p>
        </motion.div>

        {/* Featured Event */}
        {featuredEvent && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#7A32E0]/30 bg-gradient-to-br from-[#28145A]/50 to-[#0F0C1A]/50 backdrop-blur-xl">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 md:h-auto min-h-[400px]">
                  <img
                    src={featuredEvent.image}
                    alt={featuredEvent.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0F0C1A]/90 md:block hidden" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C1A]/90 to-transparent md:hidden" />
                  
                  <div className="absolute top-6 left-6 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#7A32E0] text-white text-xs font-medium flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Featured
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#28145A]/80 backdrop-blur-sm text-[#B488FF] text-xs">
                      {featuredEvent.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#E5D6FF] mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {featuredEvent.title}
                  </h3>
                  <p className="text-[#BBC5F2]/80 mb-6 text-lg">{featuredEvent.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#7A32E0]/20 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-[#B488FF]" />
                      </div>
                      <div>
                        <p className="text-[#BBC5F2]/60 text-xs">Date</p>
                        <p className="text-[#E5D6FF] text-sm font-medium">{featuredEvent.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#7A32E0]/20 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-[#B488FF]" />
                      </div>
                      <div>
                        <p className="text-[#BBC5F2]/60 text-xs">Duration</p>
                        <p className="text-[#E5D6FF] text-sm font-medium">{featuredEvent.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#7A32E0]/20 flex items-center justify-center">
                        <Users className="w-5 h-5 text-[#B488FF]" />
                      </div>
                      <div>
                        <p className="text-[#BBC5F2]/60 text-xs">Participants</p>
                        <p className="text-[#E5D6FF] text-sm font-medium">{featuredEvent.participants}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#7A32E0]/20 flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-[#B488FF]" />
                      </div>
                      <div>
                        <p className="text-[#BBC5F2]/60 text-xs">Prize Pool</p>
                        <p className="text-[#E5D6FF] text-sm font-medium">{featuredEvent.prize}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-fit bg-gradient-to-r from-[#7A32E0] to-[#6F7EEA] hover:from-[#6F7EEA] hover:to-[#7A32E0] text-white px-8 py-6 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(122,50,224,0.4)]">
                    Register Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#7A32E0]/20 bg-[#28145A]/30 backdrop-blur-sm transition-all duration-300 hover:border-[#7A32E0]/50 hover:bg-[#28145A]/50 h-full">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C1A] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#28145A]/80 backdrop-blur-sm text-[#B488FF] text-xs">
                    {event.category}
                  </span>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#E5D6FF] mb-2">{event.title}</h3>
                  <p className="text-[#BBC5F2]/70 text-sm mb-4 line-clamp-2">{event.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-[#BBC5F2]/60 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {event.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Trophy className="w-3 h-3" /> {event.prize}
                    </span>
                  </div>
                  
                  <Button
                    variant="outline"
                    className="w-full border-[#7A32E0]/30 text-[#B488FF] hover:bg-[#7A32E0]/20 hover:border-[#7A32E0] rounded-full text-sm"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
