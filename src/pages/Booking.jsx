import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle, FaCalendarAlt, FaUsers, FaBed, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const roomOptions = ['Deluxe Room', 'Executive Room', 'Family Suite', 'Luxury Suite', 'Presidential Suite'];

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', checkin: '', checkout: '',
    guests: '2', roomType: 'Deluxe Room', requests: '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0B1120] pt-28 min-h-screen">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&q=80" alt="Booking" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Reservations</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Book Your <span className="text-gold-gradient">Room</span>
          </h1>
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
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass rounded-2xl p-8 md:p-10 space-y-6"
              >
                <div>
                  <h2 className="font-playfair text-2xl text-white font-semibold">Reservation Details</h2>
                  <p className="text-[#64748B] text-sm mt-1">Complete the form to secure your stay at Grand Luxe.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="John Smith" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Phone *</label>
                      <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+1 (555) 000-0000" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Room Type *</label>
                      <select name="roomType" value={form.roomType} onChange={handleChange} className="luxury-input">
                        {roomOptions.map(r => <option key={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Check-In *</label>
                      <input name="checkin" type="date" value={form.checkin} onChange={handleChange} required className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Check-Out *</label>
                      <input name="checkout" type="date" value={form.checkout} onChange={handleChange} required className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Guests *</label>
                      <select name="guests" value={form.guests} onChange={handleChange} className="luxury-input">
                        {['1', '2', '3', '4', '5+'].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-2 font-medium uppercase tracking-wide">Special Requests</label>
                    <textarea name="requests" value={form.requests} onChange={handleChange} rows={3} placeholder="Any dietary requirements, room preferences, or special occasions?" className="luxury-input resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-sm">
                    Confirm Reservation
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                className="glass rounded-2xl p-12 text-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                  className="w-20 h-20 mx-auto bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-full flex items-center justify-center"
                >
                  <FaCheckCircle className="text-[#0B1120] text-4xl" />
                </motion.div>
                <div>
                  <h2 className="font-cormorant text-3xl text-white font-bold">Booking Confirmed!</h2>
                  <p className="text-[#94A3B8] mt-3 max-w-md mx-auto">
                    Thank you, <strong className="text-[#D4AF37]">{form.name}</strong>! Your reservation for the 
                    <strong className="text-[#D4AF37]"> {form.roomType}</strong> has been received. 
                    A confirmation email will be sent to <strong className="text-[#D4AF37]">{form.email}</strong>.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button onClick={() => setSubmitted(false)} className="btn-outline text-sm">Make Another Booking</button>
                  <Link to="/" className="btn-primary text-sm">Back to Home</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
