import { motion } from 'framer-motion';

export default function SectionHeader({ label, title, subtitle, center = true, light = false }) {
  return (
    <div className={`space-y-4 ${center ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 justify-center"
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
        <span className="section-label">{label}</span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`section-title ${light ? 'text-[#0B1120]' : 'text-white'}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`section-subtitle ${center ? 'mx-auto' : ''} ${light ? 'text-[#374151]' : ''}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
