import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import {
  FaArrowRight, FaPlayCircle, FaWifi, FaSpa, FaSwimmingPool,
  FaConciergeBell, FaUtensils, FaCar, FaDumbbell, FaGlassCheers,
  FaStar, FaQuoteLeft, FaEnvelope, FaCrown, FaCheckCircle
} from 'react-icons/fa';
import { MdRestaurantMenu, MdHotel } from 'react-icons/md';
import SectionHeader from '../components/ui/SectionHeader';
import StarRating from '../components/ui/StarRating';
import { rooms } from '../data/rooms';
import { menuItems } from '../data/menu';
import { testimonials } from '../data/testimonials';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=90',
    tagline: 'Where Luxury Meets Elegance',
    highlight: 'Grand Luxe',
    sub: 'A sanctuary of refined taste, world-class service, and unforgettable experiences.',
  },
  {
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90',
    tagline: 'Fine Dining Redefined',
    highlight: 'Culinary Excellence',
    sub: 'Award-winning chefs crafting masterpieces from the world\'s finest ingredients.',
  },
  {
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=90',
    tagline: 'Unwind in Paradise',
    highlight: 'Your Sanctuary Awaits',
    sub: 'Indulge in our world-class spa, infinity pool, and breathtaking panoramic views.',
  },
];

const amenities = [
  { icon: FaWifi, label: 'High-Speed WiFi' },
  { icon: FaSpa, label: 'Luxury Spa' },
  { icon: FaSwimmingPool, label: 'Infinity Pool' },
  { icon: FaConciergeBell, label: '24/7 Concierge' },
  { icon: FaUtensils, label: 'Fine Dining' },
  { icon: FaCar, label: 'Valet Parking' },
  { icon: FaDumbbell, label: 'Premium Gym' },
  { icon: FaGlassCheers, label: 'Sky Bar' },
];

const stats = [
  { value: '500+', label: 'Luxury Rooms' },
  { value: '25', label: 'Years of Excellence' },
  { value: '50K+', label: 'Happy Guests' },
  { value: '12', label: 'Awards Won' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' }
  }),
};

export default function Home() {
  const [newsletter, setNewsletter] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const featuredRooms = rooms.slice(0, 3);
  const featuredFood = menuItems.filter(m => m.isPopular).slice(0, 4);

  const handleNewsletter = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div className="bg-[#0B1120]">
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="absolute inset-0 w-full h-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-full">
                <img
                  src={slide.image}
                  alt={slide.tagline}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 hero-overlay" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="badge-gold mb-6"
          >
            <FaCrown className="text-xs" />
            <span>5-Star Luxury Experience</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#D4AF37] section-label mb-3"
          >
            Welcome to Grand Luxe
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl sm:text-6xl lg:text-8xl font-bold text-white leading-none mb-6 max-w-4xl px-2"
          >
            Where <span className="text-gold-gradient">Luxury</span>
            <br />Meets Elegance
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-[#CBD5E1] text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
          >
            Experience world-class hospitality and award-winning fine dining in the heart of Manhattan. 
            A sanctuary crafted for those who appreciate only the finest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 w-full sm:w-auto px-4"
          >
            <Link to="/booking" className="btn-primary gap-2">
              <MdHotel /> Book a Room
            </Link>
            <Link to="/reservation" className="btn-outline gap-2">
              <MdRestaurantMenu /> Reserve Table
            </Link>
            <Link to="/menu" className="btn-outline gap-2">
              <FaUtensils /> Explore Menu
            </Link>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2 text-[#D4AF37]/60">
              <span className="text-xs tracking-widest uppercase">Scroll</span>
              <div className="w-px h-12 bg-gradient-to-b from-[#D4AF37]/60 to-transparent animate-bounce" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ STATS ═══════════════════ */}
      <section className="relative bg-gradient-to-r from-[#0B1120] via-[#1E293B] to-[#0B1120] border-y border-[#D4AF37]/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="font-cormorant text-4xl md:text-5xl font-bold text-[#D4AF37]">{s.value}</div>
              <div className="text-[#64748B] text-sm mt-1 tracking-wide">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ FEATURED ROOMS ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Accommodations"
            title="Featured Luxury Rooms"
            subtitle="Discover our handpicked selection of premium accommodations, each crafted to provide an unparalleled experience of comfort and elegance."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredRooms.map((room, i) => (
              <motion.div
                key={room.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="luxury-card rounded-xl overflow-hidden group flex flex-col h-full"
              >
                <div className="relative overflow-hidden h-60 shrink-0">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 to-transparent" />
                  <div className="absolute top-3 right-3 badge-gold text-xs">${room.price}/night</div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1">
                    <StarRating rating={room.rating} />
                    <span className="text-white text-xs ml-1">{room.rating}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <h3 className="font-playfair text-xl text-white font-semibold">{room.name}</h3>
                  <p className="text-[#64748B] text-sm line-clamp-2">{room.description}</p>
                  <div className="flex items-center gap-4 text-xs text-[#94A3B8] pt-2">
                    <span>👤 {room.capacity} Guests</span>
                    <span>🛏 {room.bed}</span>
                    <span>📐 {room.size}</span>
                  </div>
                  <Link to="/booking" className="btn-primary w-full justify-center mt-auto text-xs">
                    Book Now <FaArrowRight className="text-xs ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/rooms" className="btn-outline gap-2">
              View All Rooms <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ ABOUT SNIPPET ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500&q=80" alt="Luxury" className="rounded-xl h-72 object-cover w-full" />
              <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80" alt="Spa" className="rounded-xl h-48 object-cover w-full mt-12" />
            </div>
            <div className="absolute -bottom-6 left-6 glass rounded-xl p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0B1120] font-bold text-lg">★</div>
                <div>
                  <div className="text-white font-semibold text-sm">AAA Five Diamond</div>
                  <div className="text-[#64748B] text-xs">Award Winner 2025</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-[#D4AF37]" />
              <span className="section-label">Our Legacy</span>
            </div>
            <h2 className="section-title">A Century of Unmatched Luxury</h2>
            <p className="text-[#94A3B8] leading-relaxed">
              Founded in 1925, Grand Luxe has been the benchmark of luxury hospitality for a century. 
              Every detail — from hand-picked artworks to custom fragrances — is curated to create 
              an experience that transcends the ordinary.
            </p>
            <p className="text-[#94A3B8] leading-relaxed">
              Our award-winning culinary team, led by three-Michelin-starred Executive Chef Armand Beaumont, 
              transforms the finest seasonal ingredients into edible art.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {['AAA Five Diamond', 'Forbes Five Star', 'Michelin 3-Star', 'World\'s Best Hotel'].map(a => (
                <div key={a} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                  <FaCheckCircle className="text-[#D4AF37] flex-shrink-0" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-primary gap-2 mt-8 inline-flex">
              Our Story <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED FOOD ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Culinary Excellence"
            title="Chef's Signature Dishes"
            subtitle="Discover the culinary artistry of our Michelin-starred chefs with our signature dishes."
          />
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFood.map((item, i) => (
              <motion.div
                key={item.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="luxury-card rounded-xl overflow-hidden group flex flex-col h-full"
              >
                <div className="relative overflow-hidden h-48 shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3 badge-gold text-xs">{item.category}</div>
                </div>
                <div className="p-5 space-y-3 flex-1 flex flex-col">
                  <h3 className="font-playfair text-lg text-white font-semibold">{item.name}</h3>
                  <p className="text-[#64748B] text-sm line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between pt-3 mt-auto">
                    <span className="text-[#D4AF37] font-bold text-lg">${item.price}</span>
                    <StarRating rating={item.rating} size="sm" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menu" className="btn-outline gap-2">
              Full Menu <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ AMENITIES ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="World-Class Facilities"
            title="Premium Amenities"
            subtitle="Every amenity at Grand Luxe is designed to exceed expectations and create unforgettable memories."
          />
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {amenities.map((a, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass rounded-xl p-6 flex flex-col items-center gap-4 text-center group hover:border-[#D4AF37]/40 transition-all cursor-default"
              >
                <div className="amenity-icon group-hover:bg-[#D4AF37]/20 group-hover:scale-110 transition-all">
                  <a.icon />
                </div>
                <span className="text-[#CBD5E1] text-sm font-medium">{a.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ SPECIAL OFFER ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Exclusive Deals"
            title="Special Offers"
            subtitle="Take advantage of our limited-time promotions and packages designed to elevate your stay."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Honeymoon Package',
                desc: 'Rose petals, champagne, couples spa, and candlelit dinner for two.',
                saving: 'Save 30%',
                color: 'from-rose-900/40 to-rose-950/20',
                image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
              },
              {
                title: 'Weekend Escape',
                desc: '2 nights luxury stay with breakfast, afternoon tea, and spa access.',
                saving: 'Save 25%',
                color: 'from-[#D4AF37]/20 to-amber-950/20',
                image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
              },
              {
                title: 'Business Elite',
                desc: 'Executive room, airport transfer, conference hall access & premium dining.',
                saving: 'Save 20%',
                color: 'from-blue-900/30 to-slate-950/20',
                image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80',
              },
            ].map((offer, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`relative rounded-xl overflow-hidden border border-[#D4AF37]/10 group min-h-[340px] flex flex-col`}
              >
                <img src={offer.image} alt={offer.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className={`absolute inset-0 bg-gradient-to-t ${offer.color} from-[#0B1120] via-[#0B1120]/70 to-transparent`} />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="badge-gold text-xs mb-4 self-start bg-[#0B1120]/50 backdrop-blur-sm">{offer.saving}</span>
                  <h3 className="font-playfair text-white text-2xl font-semibold mb-3">{offer.title}</h3>
                  <p className="text-[#CBD5E1] text-sm mb-6 leading-relaxed line-clamp-2">{offer.desc}</p>
                  <Link to="/booking" className="btn-primary text-xs justify-center w-max">
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ GALLERY PREVIEW ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0D1526]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Gallery"
            title="Glimpses of Grandeur"
            subtitle="A visual journey through our world-class facilities and unforgettable experiences."
          />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3" style={{ gridAutoRows: '152px' }}>
            {[
              'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80',
              'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80',
              'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&q=80',
              'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500&q=80',
              'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80',
              'https://images.unsplash.com/photo-1558030006-450675393462?w=500&q=80',
              'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80',
              'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=500&q=80',
            ].map((img, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`overflow-hidden rounded-lg group cursor-pointer ${i === 0 ? 'md:col-span-2 md:row-span-2 col-span-2' : ''}`}
              >
                <img
                  src={img}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/gallery" className="btn-outline gap-2">
              View Full Gallery <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Guest Reviews"
            title="What Our Guests Say"
            subtitle="Hear from our distinguished guests about their experience at Grand Luxe."
          />
          <div className="mt-16">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              breakpoints={{
                768: { slidesPerView: 2 },
                1200: { slidesPerView: 3 },
              }}
              className="pb-12"
            >
              {testimonials.map((t) => (
                <SwiperSlide key={t.id}>
                  <div className="luxury-card rounded-xl p-6 space-y-4 h-full">
                    <FaQuoteLeft className="text-[#D4AF37]/30 text-3xl" />
                    <p className="text-[#94A3B8] text-sm leading-relaxed line-clamp-3">{t.review}</p>
                    <div className="flex items-center gap-3 pt-2 border-t border-[#D4AF37]/10">
                      <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/20" />
                      <div>
                        <div className="text-white text-sm font-semibold">{t.name}</div>
                        <div className="text-[#64748B] text-xs">{t.role}</div>
                      </div>
                      <div className="ml-auto">
                        <StarRating rating={t.rating} />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* ═══════════════════ NEWSLETTER ═══════════════════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0D1526] via-[#1a2644] to-[#0D1526] border-y border-[#D4AF37]/10">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="section-label block mb-3">Stay Connected</span>
            <h2 className="font-cormorant text-4xl font-bold text-white mb-3">
              Join the <span className="text-[#D4AF37]">Inner Circle</span>
            </h2>
            <p className="text-[#64748B] mb-8">
              Subscribe for exclusive offers, early access to events, and curated luxury experiences delivered to your inbox.
            </p>
            {!subscribed ? (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                  placeholder="Your email address"
                  className="luxury-input flex-1"
                  required
                />
                <button type="submit" className="btn-primary justify-center gap-2 whitespace-nowrap w-full sm:w-auto">
                  <FaEnvelope /> Subscribe
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-[#D4AF37]"
              >
                <FaCheckCircle className="text-2xl" />
                <span className="font-semibold">Welcome to the Inner Circle!</span>
              </motion.div>
            )}
            <p className="text-[#475569] text-xs mt-4">By subscribing, you agree to our privacy policy. Unsubscribe anytime.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
