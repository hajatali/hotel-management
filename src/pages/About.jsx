import { motion } from 'framer-motion';
import { FaTrophy, FaStar, FaAward, FaGlobe } from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import { teamMembers } from '../data/testimonials';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' } }),
};

const awards = [
  { icon: FaTrophy, title: 'AAA Five Diamond', year: '2023–2025', desc: 'Consecutive Five Diamond Award' },
  { icon: FaStar, title: 'Forbes Five Star', year: '2022–2025', desc: 'Forbes Travel Guide Five Star' },
  { icon: FaAward, title: 'Michelin 3-Star', year: '2020–2025', desc: 'Restaurant Michelin Stars' },
  { icon: FaGlobe, title: "World's Best Hotel", year: '2024', desc: 'Travel + Leisure Global Awards' },
];

export default function About() {
  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
            alt="About hero"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/80 to-[#0B1120]" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center space-y-4">
          <span className="section-label block">Our Heritage</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            About <span className="text-gold-gradient">Grand Luxe</span>
          </h1>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto">
            A century of excellence, passion, and an unwavering commitment to delivering the world's finest hospitality and dining experiences.
          </p>
        </div>
      </section>

      {/* Hotel Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80"
                alt="Grand Luxe Hotel"
                className="rounded-xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-5 -right-5 glass rounded-xl p-5 max-w-48">
                <div className="text-[#D4AF37] font-cormorant text-4xl font-bold">100</div>
                <div className="text-[#CBD5E1] text-sm">Years of Luxury</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            <span className="section-label">The Hotel Story</span>
            <h2 className="section-title">A Legacy Built on Excellence</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              Grand Luxe was founded in 1925 by visionary hotelier Charles de la Montagne, who believed that luxury was not just about opulence, but about creating moments that last a lifetime. Starting with just 50 rooms in the heart of Manhattan, the hotel quickly became the preferred residence of royalty, world leaders, and cultural icons.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              Over the decades, Grand Luxe has expanded to 500 rooms while maintaining its intimate character and personalized service that has defined it for a century. Each renovation has preserved the original Art Deco grandeur while incorporating modern luxury and sustainability.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              Today, under the stewardship of the third generation of the de la Montagne family, Grand Luxe continues to set the standard for luxury hospitality, welcoming over 50,000 guests annually and maintaining its coveted Five Diamond and Forbes Five Star ratings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Restaurant Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1 space-y-5"
          >
            <span className="section-label">Restaurant Story</span>
            <h2 className="section-title">Where Culinary Art Is Born</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              The Grand Luxe Restaurant was established in 1928, three years after the hotel opened, when Charles de la Montagne hired legendary French chef Philippe Dumont to create a dining destination worthy of the hotel's prestigious guests.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              Under successive generations of visionary chefs, our kitchen has earned and maintained three Michelin stars — a distinction held continuously since 1975. Today, our Executive Chef Armand Beaumont leads a team of 45 culinary professionals who source only the finest seasonal ingredients from trusted producers worldwide.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              From the intimate private dining suites to our celebrated rooftop restaurant and the legendary Grand Dining Room, every meal at Grand Luxe is a choreographed performance of taste, texture, and artistry.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
              alt="Fine Dining"
              className="rounded-xl w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Who We Are" title="Mission & Vision" />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass rounded-xl p-8 space-y-4"
            >
              <div className="amenity-icon text-2xl">🎯</div>
              <h3 className="font-playfair text-2xl text-white font-semibold">Our Mission</h3>
              <p className="text-[#94A3B8] leading-relaxed">
                To deliver an unparalleled luxury experience that exceeds the expectations of every guest through flawless service, exceptional dining, and accommodations that feel like home — but infinitely better. We strive to create meaningful connections and memories that last a lifetime.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass rounded-xl p-8 space-y-4"
            >
              <div className="amenity-icon text-2xl">🌟</div>
              <h3 className="font-playfair text-2xl text-white font-semibold">Our Vision</h3>
              <p className="text-[#94A3B8] leading-relaxed">
                To be the world's most beloved luxury hospitality brand — one that continuously redefines what it means to offer the ultimate guest experience. We envision a future where sustainable practices and technological innovation enhance rather than diminish the timeless art of genuine luxury.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="Recognition" title="Awards & Accolades" subtitle="Recognition from the world's most prestigious hospitality authorities." />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="luxury-card rounded-xl p-6 text-center space-y-4 flex flex-col h-full"
              >
                <div className="w-14 h-14 shrink-0 mx-auto bg-gradient-to-br from-[#D4AF37]/20 to-[#D4AF37]/5 border border-[#D4AF37]/30 rounded-xl flex items-center justify-center">
                  <award.icon className="text-[#D4AF37] text-2xl" />
                </div>
                <div className="flex-1 flex flex-col">
                  <h4 className="font-playfair text-white font-semibold text-lg">{award.title}</h4>
                  <div className="badge-gold text-xs mx-auto mt-3 mb-2 inline-flex">{award.year}</div>
                  <p className="text-[#64748B] text-xs mt-auto">{award.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="The Talent" title="Meet Our Expert Team" subtitle="The brilliant minds and passionate hearts behind every Grand Luxe experience." />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="luxury-card rounded-xl overflow-hidden group text-center flex flex-col h-full"
              >
                <div className="relative h-60 shrink-0 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent" />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col">
                  <h4 className="font-playfair text-white font-semibold text-lg">{member.name}</h4>
                  <div className="badge-gold text-xs mx-auto">{member.role}</div>
                  <p className="text-[#64748B] text-xs leading-relaxed flex-1">{member.bio}</p>
                  <p className="text-[#D4AF37] text-xs font-medium pt-2 border-t border-[#D4AF37]/10 mt-auto">{member.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
