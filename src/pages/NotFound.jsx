import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="bg-[#0B1120] min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="space-y-8 max-w-lg"
      >
        <div className="font-cormorant font-bold leading-none">
          <div className="text-[120px] md:text-[180px] text-transparent bg-clip-text bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/10">404</div>
        </div>
        <div className="space-y-4">
          <h1 className="font-playfair text-3xl md:text-4xl text-white font-semibold">Page Not Found</h1>
          <p className="text-[#64748B] leading-relaxed">
            It seems this page has checked out. Let us guide you back to your destination.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary gap-2">
            <FaHome /> Back to Home
          </Link>
          <Link to="/rooms" className="btn-outline gap-2">
            <FaArrowLeft /> View Rooms
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
