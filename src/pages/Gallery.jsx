import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from 'react-icons/fa';
import { galleryImages } from '../data/testimonials';

const categories = ['All', 'Rooms', 'Restaurant', 'Food', 'Events', 'Pool', 'Spa', 'Wedding'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === 'All' ? galleryImages : galleryImages.filter(g => g.category === activeCategory);

  const openLightbox = (img) => setLightbox(img);
  const closeLightbox = () => setLightbox(null);
  const prev = () => {
    const idx = filtered.findIndex(g => g.id === lightbox.id);
    setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length]);
  };
  const next = () => {
    const idx = filtered.findIndex(g => g.id === lightbox.id);
    setLightbox(filtered[(idx + 1) % filtered.length]);
  };

  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80" alt="Gallery" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Visual Journey</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Our <span className="text-gold-gradient">Gallery</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            A curated collection of moments that define the Grand Luxe experience.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-[72px] z-30 bg-[#111827]/95 backdrop-blur-xl border-y border-[#D4AF37]/10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-2 min-w-max justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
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

      {/* Gallery Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            >
              {filtered.map((img, i) => (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer"
                  onClick={() => openLightbox(img)}
                >
                  <img
                    src={img.image}
                    alt={img.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                    <FaExpand className="text-white text-2xl mb-2" />
                    <p className="text-white text-sm font-medium">{img.title}</p>
                    <span className="badge-gold text-xs mt-1">{img.category}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightbox.image} alt={lightbox.title} className="w-full rounded-lg object-contain max-h-[80vh]" />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
                <p className="text-white font-medium">{lightbox.title}</p>
                <span className="badge-gold text-xs">{lightbox.category}</span>
              </div>
              <button onClick={closeLightbox} className="absolute top-3 right-3 w-9 h-9 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors">
                <FaTimes />
              </button>
              <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors">
                <FaChevronLeft />
              </button>
              <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors">
                <FaChevronRight />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
