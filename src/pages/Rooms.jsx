import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaWifi, FaTv, FaSnowflake, FaGlassMartini, FaSwimmingPool,
  FaUtensils, FaStar, FaUsers, FaBed, FaRulerCombined,
  FaCheckCircle, FaTimesCircle
} from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import StarRating from '../components/ui/StarRating';
import { rooms } from '../data/rooms';

const roomTypes = ['All', 'Deluxe', 'Executive', 'Family', 'Luxury', 'Presidential'];
const priceRanges = ['All Prices', 'Under $300', '$300–$600', 'Over $600'];

const amenityIcons = {
  ac: { icon: FaSnowflake, label: 'Air Conditioning' },
  wifi: { icon: FaWifi, label: 'Free WiFi' },
  tv: { icon: FaTv, label: 'Smart TV' },
  minibar: { icon: FaGlassMartini, label: 'Mini Bar' },
  breakfast: { icon: FaUtensils, label: 'Breakfast' },
  balcony: { icon: FaCheckCircle, label: 'Balcony' },
  pool: { icon: FaSwimmingPool, label: 'Pool Access' },
};

export default function Rooms() {
  const [typeFilter, setTypeFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All Prices');
  const [guestFilter, setGuestFilter] = useState('Any');

  const filtered = rooms.filter((room) => {
    const typeMatch = typeFilter === 'All' || room.name.toLowerCase().includes(typeFilter.toLowerCase());
    const priceMatch =
      priceFilter === 'All Prices' ||
      (priceFilter === 'Under $300' && room.price < 300) ||
      (priceFilter === '$300–$600' && room.price >= 300 && room.price <= 600) ||
      (priceFilter === 'Over $600' && room.price > 600);
    const guestMatch =
      guestFilter === 'Any' ||
      (guestFilter === '1–2' && room.capacity <= 2) ||
      (guestFilter === '3–4' && room.capacity >= 3);
    return typeMatch && priceMatch && guestMatch;
  });

  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&q=80" alt="Rooms" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Accommodations</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Luxury <span className="text-gold-gradient">Rooms & Suites</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            Discover your perfect sanctuary among our exquisite collection of rooms and suites.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-[72px] z-30 bg-[#111827]/95 backdrop-blur-xl border-y border-[#D4AF37]/10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Room type */}
          <div className="flex gap-2 flex-wrap justify-center">
            {roomTypes.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  typeFilter === type
                    ? 'bg-[#D4AF37] text-[#0B1120] font-bold'
                    : 'border border-[#D4AF37]/20 text-[#94A3B8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            {/* Price */}
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="luxury-input text-sm py-2 w-auto"
            >
              {priceRanges.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            {/* Guests */}
            <select
              value={guestFilter}
              onChange={(e) => setGuestFilter(e.target.value)}
              className="luxury-input text-sm py-2 w-auto"
            >
              <option value="Any">Any Guests</option>
              <option value="1–2">1–2 Guests</option>
              <option value="3–4">3–4 Guests</option>
            </select>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-[#64748B]">No rooms match your filters.</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filtered.map((room, i) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="luxury-card rounded-xl overflow-hidden flex flex-col md:flex-row group h-full"
                >
                  {/* Image */}
                  <div className="relative md:w-64 flex-shrink-0 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-52 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 badge-gold text-xs">${room.price}<span className="font-normal">/night</span></div>
                  </div>
                  {/* Info */}
                  <div className="flex-1 p-6 space-y-4 flex flex-col">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-playfair text-xl text-white font-semibold">{room.name}</h3>
                        <div className="flex items-center gap-1">
                          <StarRating rating={room.rating} />
                          <span className="text-[#94A3B8] text-xs">({room.reviews})</span>
                        </div>
                      </div>
                      <p className="text-[#64748B] text-sm mt-2 line-clamp-2">{room.description}</p>
                    </div>
                    {/* Details */}
                    <div className="flex flex-wrap gap-3 text-xs text-[#94A3B8] pt-2 border-t border-[#D4AF37]/10">
                      <span className="flex items-center gap-1"><FaUsers className="text-[#D4AF37]" /> {room.capacity} Guests</span>
                      <span className="flex items-center gap-1"><FaBed className="text-[#D4AF37]" /> {room.bed}</span>
                      <span className="flex items-center gap-1"><FaRulerCombined className="text-[#D4AF37]" /> {room.size}</span>
                    </div>
                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(room.amenities).map(([key, val]) => {
                        const amenity = amenityIcons[key];
                        if (!amenity) return null;
                        return (
                          <span
                            key={key}
                            className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded-full ${
                              val ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20' : 'bg-white/5 text-[#475569]'
                            }`}
                          >
                            {val ? <FaCheckCircle className="text-[8px]" /> : <FaTimesCircle className="text-[8px]" />}
                            {amenity.label}
                          </span>
                        );
                      })}
                    </div>
                    <Link to="/booking" className="btn-primary text-xs justify-center w-full mt-auto pt-3">
                      Book Now — ${room.price}/night
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
