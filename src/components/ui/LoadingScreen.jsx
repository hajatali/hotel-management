import { motion } from 'framer-motion';
import { FaCrown } from 'react-icons/fa';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0B1120] z-[9999] flex flex-col items-center justify-center gap-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute flex items-center justify-center"
      >
        <FaCrown className="text-[#D4AF37] text-2xl" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <div className="font-cormorant text-2xl font-bold text-white tracking-wider">Grand <span className="text-[#D4AF37]">Luxe</span></div>
        <div className="text-[#64748B] text-xs tracking-[0.3em] uppercase mt-1">Hotel & Dining</div>
      </motion.div>
    </div>
  );
}
