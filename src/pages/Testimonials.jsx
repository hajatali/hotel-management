import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaQuoteLeft } from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import StarRating from '../components/ui/StarRating';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1920&q=80" alt="Testimonials" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Reviews</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Guest <span className="text-gold-gradient">Testimonials</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            Real stories from distinguished guests who have experienced the Grand Luxe difference.
          </p>
        </div>
      </section>

      {/* Slider */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="luxury-card rounded-xl p-8 h-full flex flex-col gap-4"
                >
                  <FaQuoteLeft className="text-[#D4AF37]/30 text-4xl" />
                  <p className="text-[#94A3B8] leading-relaxed flex-1">"{t.review}"</p>
                  <div>
                    <StarRating rating={t.rating} size="md" />
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#D4AF37]/10">
                      <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]/30" />
                      <div>
                        <div className="text-white font-semibold">{t.name}</div>
                        <div className="text-[#64748B] text-sm">{t.role}</div>
                        <div className="text-[#D4AF37] text-xs">{t.stay} · {t.date}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* All Reviews Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader label="All Reviews" title="Every Voice Matters" subtitle="A selection of heartfelt reviews from our global family of guests." />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-6 flex flex-col sm:flex-row gap-4 h-full"
              >
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]/30 flex-shrink-0 mx-auto sm:mx-0" />
                <div className="flex-1 flex flex-col space-y-3 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-2">
                    <div>
                      <div className="text-white font-semibold">{t.name}</div>
                      <div className="text-[#64748B] text-sm">{t.role}</div>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                  <p className="text-[#94A3B8] text-sm leading-relaxed flex-1">"{t.review}"</p>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#D4AF37] pt-2 mt-auto border-t border-[#D4AF37]/10">
                    <span className="badge-gold">{t.stay}</span>
                    <span className="text-[#475569]">{t.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
