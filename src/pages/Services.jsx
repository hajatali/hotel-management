import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaUtensils, FaBed, FaHeart, FaBriefcase, FaChild, FaCloudSun,
  FaSwimmingPool, FaSpa, FaDumbbell, FaPlane, FaConciergeBell,
  FaTshirt, FaCar, FaMap, FaFire, FaGlassCheers, FaWifi
} from 'react-icons/fa';
import { MdOutlineCelebration } from 'react-icons/md';
import { services } from '../data/services';
import SectionHeader from '../components/ui/SectionHeader';

const iconMap = {
  FaUtensils, FaBed, FaHeart, FaBriefcase, FaChild: FaChild || FaBed,
  FaCloudSun, FaSwimmingPool, FaSpa, FaDumbbell, FaPlane,
  FaConciergeBell, FaTshirt, FaCar, FaMap, FaFire, FaGlassCheers, FaWifi,
  FaBirthdayCake: FaConciergeBell,
};

const categories = ['All', 'Dining', 'Accommodation', 'Events', 'Business', 'Leisure', 'Wellness', 'Concierge', 'Technology'];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80" alt="Services" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">World-Class</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Our <span className="text-gold-gradient">Services</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            From fine dining to wellness retreats, every service is designed to exceed your highest expectations.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-[72px] z-30 bg-[#111827]/95 backdrop-blur-xl border-y border-[#D4AF37]/10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#0B1120] font-bold'
                    : 'border border-[#D4AF37]/20 text-[#94A3B8] hover:border-[#D4AF37]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((service, i) => {
            const Icon = iconMap[service.icon] || FaConciergeBell;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="luxury-card rounded-xl overflow-hidden group h-full flex flex-col"
              >
                <div className="relative h-60 overflow-hidden flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent" />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-[#D4AF37] rounded-lg flex items-center justify-center">
                    <Icon className="text-[#0B1120] text-xl" />
                  </div>
                  <div className="absolute bottom-3 right-3 badge-gold text-xs">{service.category}</div>
                </div>
                <div className="p-6 flex flex-col flex-1 space-y-3">
                  <h3 className="font-playfair text-xl text-white font-semibold">{service.name}</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed flex-1">{service.description}</p>
                  <button className="btn-outline text-xs px-5 py-2.5 mt-auto">Learn More</button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
