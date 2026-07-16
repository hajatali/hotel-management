import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaFacebookF, FaTwitter, FaCheckCircle } from 'react-icons/fa';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="bg-[#0B1120] pt-28">
      {/* Hero */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1920&q=80" alt="Contact" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 to-[#0B1120]" />
        </div>
        <div className="relative text-center">
          <span className="section-label block mb-3">Get In Touch</span>
          <h1 className="font-cormorant text-5xl md:text-7xl font-bold text-white">
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-playfair text-3xl text-white font-semibold mb-4">We're Here to Help</h2>
              <p className="text-[#94A3B8] leading-relaxed">Our dedicated concierge team is available 24/7 to assist with reservations, inquiries, or any special requests.</p>
            </div>
            <div className="space-y-5">
              {[
                { icon: FaMapMarkerAlt, title: 'Address', info: '1 Luxury Boulevard, Manhattan, New York, NY 10001' },
                { icon: FaPhone, title: 'Phone', info: '+1 (555) 123-4567' },
                { icon: FaEnvelope, title: 'Email', info: 'hello@grandluxe.com' },
                { icon: FaClock, title: 'Hours', info: '24/7 — Always at your service' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                  <div className="amenity-icon flex-shrink-0">
                    <item.icon />
                  </div>
                  <div>
                    <div className="text-[#D4AF37] text-sm font-semibold">{item.title}</div>
                    <div className="text-[#94A3B8] text-sm">{item.info}</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div>
              <h4 className="text-white font-medium mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/20 flex items-center justify-center text-[#64748B] hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
            {/* Map embed */}
            <div className="rounded-xl overflow-hidden border border-[#D4AF37]/10 h-64 md:h-80">
              <iframe
                title="Grand Luxe Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48374.25613698584!2d-74.00594900000001!3d40.712776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a47df06b185%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1703000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 space-y-5"
          >
            {!sent ? (
              <>
                <h2 className="font-playfair text-2xl text-white font-semibold">Send a Message</h2>
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide">Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Your Name" className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide">Email *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="luxury-input" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide">Subject *</label>
                    <input name="subject" value={form.subject} onChange={handleChange} required placeholder="How can we help?" className="luxury-input" />
                  </div>
                  <div>
                    <label className="block text-xs text-[#94A3B8] mb-2 uppercase tracking-wide">Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Write your message here..." className="luxury-input resize-none" />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">Send Message</button>
                </form>
              </>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <FaCheckCircle className="text-[#0B1120] text-3xl" />
                </div>
                <h3 className="font-playfair text-2xl text-white font-semibold">Message Sent!</h3>
                <p className="text-[#94A3B8]">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-outline text-sm">Send Another</button>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
