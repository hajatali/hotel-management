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

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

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
        {/* Top utility bar — desktop only */}
        <div className={`hidden lg:block border-b ${
          transparent ? 'border-white/10' : 'border-[#D4AF37]/10'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2">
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
        </div>

        {/* Main nav row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[60px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-sm flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all">
              <FaCrown className="text-[#0B1120] text-base" />
            </div>
            <div>
              <div className="font-cormorant font-bold text-xl leading-none text-white tracking-wide">
                Grand <span className="text-[#D4AF37]">Luxe</span>
              </div>
              <div className="text-[9px] text-[#64748B] tracking-[0.25em] uppercase">Hotel &amp; Dining</div>
            </div>
          </Link>

          {/* Desktop nav links */}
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

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full border border-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
              aria-label="Open cart"
            >
              <FaShoppingCart className="text-sm" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#0B1120] text-[9px] font-bold rounded-full flex items-center justify-center min-w-[18px] min-h-[18px] px-0.5">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Book Now CTA — hidden on mobile, shown on md+ */}
            <Link to="/booking" className="hidden md:inline-flex btn-primary text-xs py-2.5 px-5">
              Book Now
            </Link>

            {/* Hamburger — visible below lg */}
            <button
              className="lg:hidden p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-[#0B1120]/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute right-0 top-0 bottom-0 w-[80vw] sm:w-[320px] max-w-sm bg-[#111827] border-l border-[#D4AF37]/10 flex flex-col shadow-2xl"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/10 flex-shrink-0">
                <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <div className="w-7 h-7 bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-sm flex items-center justify-center">
                    <FaCrown className="text-[#0B1120] text-xs" />
                  </div>
                  <span className="font-cormorant font-bold text-lg text-white">Grand <span className="text-[#D4AF37]">Luxe</span></span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-[#D4AF37] p-1 hover:bg-[#D4AF37]/10 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Nav links */}
              <div className="flex flex-col py-4 px-4 gap-1 flex-1 overflow-y-auto">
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
                        `flex items-center px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-l-2 border-[#D4AF37] pl-3'
                            : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="p-5 border-t border-[#D4AF37]/10 flex flex-col gap-3 flex-shrink-0">
                <Link to="/booking" className="btn-primary w-full justify-center" onClick={() => setMobileOpen(false)}>
                  Book a Room
                </Link>
                <Link to="/reservation" className="btn-outline w-full justify-center" onClick={() => setMobileOpen(false)}>
                  Reserve Table
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
