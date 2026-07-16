import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const occasions = ['None', 'Anniversary', 'Birthday', 'Proposal', 'Business Dinner', 'Graduation', 'Other'];
const timeSlots = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '7:00 PM', guests: '2', occasion: 'None', notes: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="bg-[#0B1120] pt-28 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Reservation" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Fine Dining</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Reserve a <span className="text-gold-gradient">Table</span>
          </h1>
          <p className="text-[#94A3B8] text-lg mt-4 max-w-xl mx-auto">
            Secure your dining experience at our award-winning restaurant.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="glass rounded-2xl p-8 md:p-10 space-y-6"
              >
                <div>
                  <h2 className="font-playfair text-2xl text-white font-semibold">Table Reservation</h2>
                  <p className="text-[#64748B] text-sm mt-1">Reserve your table at Grand Luxe Restaurant.</p>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Jane Smith" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="jane@example.com" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Phone *</label>
                      <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+1 (555) 000-0000" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Guests *</label>
                      <select name="guests" value={form.guests} onChange={handleChange} className="luxury-input">
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Date *</label>
                      <input name="date" type="date" value={form.date} onChange={handleChange} required className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Time *</label>
                      <select name="time" value={form.time} onChange={handleChange} className="luxury-input">
                        {timeSlots.map(t => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Occasion</label>
                      <select name="occasion" value={form.occasion} onChange={handleChange} className="luxury-input">
                        {occasions.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide font-medium">Special Notes</label>
                    <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Dietary requirements, allergies, or special arrangements?" className="luxury-input resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-sm">Confirm Reservation</button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', damping: 20 }}
                className="glass rounded-2xl p-12 text-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 mx-auto bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-full flex items-center justify-center"
                >
                  <FaCheckCircle className="text-[#0B1120] text-4xl" />
                </motion.div>
                <div>
                  <h2 className="font-cormorant text-3xl text-white font-bold">Table Reserved!</h2>
                  <p className="text-[#94A3B8] mt-3 max-w-md mx-auto">
                    Your table for <strong className="text-[#D4AF37]">{form.guests} guests</strong> on 
                    <strong className="text-[#D4AF37]"> {form.date}</strong> at 
                    <strong className="text-[#D4AF37]"> {form.time}</strong> has been confirmed. See you soon, {form.name}!
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button onClick={() => setSubmitted(false)} className="btn-outline text-sm">New Reservation</button>
                  <Link to="/menu" className="btn-primary text-sm">View Menu</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
