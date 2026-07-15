import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBars, FaTimes, FaShoppingCart, FaPhoneAlt, FaCrown
} from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/menu', label: 'Menu' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent
            ? 'bg-transparent border-transparent'
            : 'bg-[#0B1120]/95 backdrop-blur-xl border-b border-[#D4AF37]/10 shadow-2xl'
        }`}
      >
        {/* Top bar */}
        <div className={`hidden lg:flex items-center justify-between px-8 py-2 border-b ${
          transparent ? 'border-white/10' : 'border-[#D4AF37]/10'
        }`}>
          <div className="flex items-center gap-6 text-xs text-[#CBD5E1]">
            <a href="tel:+15551234567" className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <FaPhoneAlt className="text-[#D4AF37] text-xs" />
              +1 (555) 123-4567
            </a>
            <span className="text-[#64748B]">|</span>
            <span>Open 24/7 — Reservations welcome</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#CBD5E1]">
            <Link to="/booking" className="hover:text-[#D4AF37] transition-colors">Book a Room</Link>
            <span className="text-[#64748B]">|</span>
            <Link to="/reservation" className="hover:text-[#D4AF37] transition-colors">Reserve Table</Link>
          </div>
        </div>

        {/* Main nav */}
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-sm flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all">
              <FaCrown className="text-[#0B1120] text-base" />
            </div>
            <div>
              <div className="font-cormorant font-bold text-xl leading-none text-white tracking-wide">
                Grand <span className="text-[#D4AF37]">Luxe</span>
              </div>
              <div className="text-[9px] text-[#64748B] tracking-[0.25em] uppercase">Hotel & Dining</div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 group ${
                    isActive ? 'text-[#D4AF37]' : 'text-[#CBD5E1] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#D4AF37] rounded transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                    }`} />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full border border-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
              aria-label="Open cart"
            >
              <FaShoppingCart className="text-sm" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-[#D4AF37] text-[#0B1120] text-[9px] font-bold rounded-full flex items-center justify-center min-w-[18px] min-h-[18px]">
                  {itemCount}
                </span>
              )}
            </button>
            <Link to="/booking" className="hidden md:inline-flex btn-primary text-xs py-2.5 px-5">
              Book Now
            </Link>
            <button
              className="lg:hidden p-2 text-[#D4AF37]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-[#0B1120]/95 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-[85vw] sm:w-80 max-w-[320px] bg-[#111827] border-l border-[#D4AF37]/10 flex flex-col">
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/10">
                <span className="font-cormorant text-xl font-bold text-white">Navigation</span>
                <button onClick={() => setMobileOpen(false)} className="text-[#D4AF37]">
                  <FaTimes className="text-xl" />
                </button>
              </div>
              <div className="flex flex-col py-6 px-4 gap-1 flex-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37]'
                            : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
              <div className="p-4 border-t border-[#D4AF37]/10 flex flex-col gap-3">
                <Link to="/booking" className="btn-primary w-full justify-center">Book a Room</Link>
                <Link to="/reservation" className="btn-outline w-full justify-center">Reserve Table</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
