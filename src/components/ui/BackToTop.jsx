import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

export default function BackToTop({ show }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-full flex items-center justify-center text-[#0B1120] shadow-lg hover:shadow-[0_0_24px_rgba(212,175,55,0.5)] transition-all hover:-translate-y-1 pulse-gold"
          aria-label="Back to top"
        >
          <FaArrowUp className="text-sm font-bold" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
