import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaRegHeart, FaShoppingCart, FaStar } from 'react-icons/fa';
import SectionHeader from '../components/ui/SectionHeader';
import StarRating from '../components/ui/StarRating';
import { menuItems, menuCategories } from '../data/menu';
import { useCart } from '../context/CartContext';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [added, setAdded] = useState({});
  const { addItem, setIsCartOpen } = useCart();

  const filtered = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const toggleFav = (id) => setFavorites(prev =>
    prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
  );

  const handleAddToCart = (item) => {
    addItem(item);
    setAdded(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [item.id]: false })), 1200);
  };

  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Menu" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Fine Dining</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Our <span className="text-gold-gradient">Menu</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            Curated by Michelin-starred chefs, every dish is a masterpiece of flavor and artistry.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-[72px] z-30 bg-[#111827]/95 backdrop-blur-xl border-y border-[#D4AF37]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {menuCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#0B1120] font-bold shadow-[0_0_16px_rgba(212,175,55,0.3)]'
                    : 'border border-[#D4AF37]/20 text-[#94A3B8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="luxury-card rounded-xl overflow-hidden group flex flex-col h-full"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-52 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    {item.isPopular && (
                      <div className="absolute top-2 left-2 badge-gold text-xs">Popular</div>
                    )}
                    <button
                      onClick={() => toggleFav(item.id)}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-[#D4AF37]/20 transition-colors"
                    >
                      {favorites.includes(item.id)
                        ? <FaHeart className="text-[#D4AF37] text-sm" />
                        : <FaRegHeart className="text-white/70 text-sm" />}
                    </button>
                    <div className="absolute bottom-2 left-2 badge-gold text-[10px]">{item.category}</div>
                  </div>
                  {/* Info */}
                  <div className="p-4 flex flex-col flex-1 space-y-2">
                    <h3 className="font-playfair text-white font-semibold leading-snug">{item.name}</h3>
                    <p className="text-[#64748B] text-xs line-clamp-2 flex-1">{item.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-1">
                        <StarRating rating={item.rating} />
                        <span className="text-[#64748B] text-xs">({item.reviews})</span>
                      </div>
                      <span className="text-[#D4AF37] font-bold text-lg">${item.price}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className={`btn-primary w-full justify-center text-xs transition-all mt-auto ${
                        added[item.id] ? 'bg-green-600 border-green-600' : ''
                      }`}
                    >
                      <FaShoppingCart className="text-xs" />
                      {added[item.id] ? 'Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
