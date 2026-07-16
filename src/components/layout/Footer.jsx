import { Link } from 'react-router-dom';
import { FaCrown, FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaTripadvisor } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/rooms', label: 'Our Rooms' },
  { to: '/menu', label: 'Restaurant Menu' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const serviceLinks = [
  { to: '/services', label: 'Fine Dining' },
  { to: '/services', label: 'Spa & Wellness' },
  { to: '/services', label: 'Wedding Hall' },
  { to: '/services', label: 'Conference Hall' },
  { to: '/services', label: 'Swimming Pool' },
  { to: '/services', label: 'Airport Pickup' },
  { to: '/services', label: 'Room Service' },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=150&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=150&q=80',
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=150&q=80',
  'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=150&q=80',
  'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=150&q=80',
  'https://images.unsplash.com/photo-1558030006-450675393462?w=150&q=80',
];

export default function Footer() {
  const handleNewsletter = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <footer className="bg-[#060D1A] border-t border-[#D4AF37]/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">
        {/* Brand */}
        <div className="space-y-5 flex flex-col items-center md:items-start">
          <Link to="/" className="flex items-center justify-center md:justify-start gap-2.5 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-sm flex items-center justify-center">
              <FaCrown className="text-[#0B1120]" />
            </div>
            <div>
              <div className="font-cormorant font-bold text-xl text-white tracking-wide">
                Grand <span className="text-[#D4AF37]">Luxe</span>
              </div>
              <div className="text-[9px] text-[#64748B] tracking-[0.25em] uppercase">Hotel & Dining</div>
            </div>
          </Link>
          <p className="text-[#64748B] text-sm leading-relaxed">
            Where world-class hospitality meets culinary excellence. A destination for those who demand only the finest.
          </p>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3 text-[#94A3B8]">
              <MdLocationOn className="text-[#D4AF37] mt-0.5 flex-shrink-0 text-base" />
              <span>1 Luxury Boulevard, Manhattan, New York, NY 10001</span>
            </div>
            <div className="flex items-center gap-3 text-[#94A3B8]">
              <MdPhone className="text-[#D4AF37] flex-shrink-0 text-base" />
              <a href="tel:+15551234567" className="hover:text-[#D4AF37] transition-colors">+1 (555) 123-4567</a>
            </div>
            <div className="flex items-center gap-3 text-[#94A3B8]">
              <MdEmail className="text-[#D4AF37] flex-shrink-0 text-base" />
              <a href="mailto:hello@grandluxe.com" className="hover:text-[#D4AF37] transition-colors">hello@grandluxe.com</a>
            </div>
          </div>
          {/* Socials */}
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            {[FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaTripadvisor].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/20 flex items-center justify-center text-[#64748B] hover:text-[#D4AF37] hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10 transition-all text-sm"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-playfair text-white font-semibold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-[#64748B] text-sm hover:text-[#D4AF37] transition-colors flex items-center justify-center md:justify-start gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40 group-hover:bg-[#D4AF37] transition-colors" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-playfair text-white font-semibold text-lg mb-6">Our Services</h4>
          <ul className="space-y-3">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-[#64748B] text-sm hover:text-[#D4AF37] transition-colors flex items-center justify-center md:justify-start gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40 group-hover:bg-[#D4AF37] transition-colors" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter + Instagram */}
        <div className="space-y-6">
          <div>
            <h4 className="font-playfair text-white font-semibold text-lg mb-2">Newsletter</h4>
            <p className="text-[#64748B] text-sm mb-4">Exclusive offers and updates delivered to your inbox.</p>
            <form onSubmit={handleNewsletter} className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="luxury-input text-sm"
                required
              />
              <button type="submit" className="btn-primary justify-center text-xs">Subscribe</button>
            </form>
          </div>
          <div>
            <h4 className="font-playfair text-white font-semibold text-base mb-3 flex items-center justify-center md:justify-start gap-2">
              <FaInstagram className="text-[#D4AF37]" /> Instagram
            </h4>
            <div className="grid grid-cols-3 gap-1.5">
              {instagramImages.map((src, i) => (
                <a key={i} href="#" className="group overflow-hidden rounded-sm">
                  <img
                    src={src}
                    alt={`Instagram ${i + 1}`}
                    className="w-full h-16 object-cover group-hover:scale-110 transition-transform duration-300 opacity-80 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#D4AF37]/10 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#475569] text-center md:text-left">
          <p>© 2025 Grand Luxe Hotel & Restaurant. All rights reserved.</p>
          <div className="flex flex-wrap justify-center md:justify-end gap-5">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
