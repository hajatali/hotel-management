import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaCheckCircle, FaTag } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeItem, updateQty, subtotal, tax, delivery, discount, total, coupon, setCoupon, clearCart } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [ordered, setOrdered] = useState(false);

  const handleCoupon = () => {
    if (couponInput.trim().toUpperCase() === 'LUXE20') setCoupon('LUXE20');
    else alert('Invalid code. Try LUXE20');
  };

  const handleOrder = () => {
    setOrdered(true);
    clearCart();
  };

  if (ordered) {
    return (
      <div className="bg-[#0B1120] pt-28 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="glass rounded-2xl p-12 text-center space-y-6 max-w-lg w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto bg-gradient-to-br from-[#D4AF37] to-[#c9a227] rounded-full flex items-center justify-center"
          >
            <FaCheckCircle className="text-[#0B1120] text-5xl" />
          </motion.div>
          <div>
            <h2 className="font-cormorant text-4xl text-white font-bold">Order Placed!</h2>
            <p className="text-[#94A3B8] mt-3">Your order has been confirmed. Our team will prepare your selection with care.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link to="/menu" className="btn-primary justify-center">Order Again</Link>
            <Link to="/" className="btn-outline justify-center">Back to Home</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B1120] pt-28 min-h-screen">
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span className="section-label block mb-2">Checkout</span>
            <h1 className="font-cormorant text-4xl md:text-5xl text-white font-bold">
              Your <span className="text-gold-gradient">Order</span>
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-24 space-y-5">
              <FaShoppingBag className="text-7xl text-[#D4AF37]/10 mx-auto" />
              <p className="text-[#64748B] text-lg">Your cart is empty.</p>
              <Link to="/menu" className="btn-primary inline-flex gap-2">Browse Our Menu</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="luxury-card rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                  >
                    <img src={item.image} alt={item.name} className="w-full sm:w-20 h-32 sm:h-20 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0 w-full">
                      <h3 className="text-white font-semibold truncate">{item.name}</h3>
                      <p className="text-[#64748B] text-sm">{item.category}</p>
                      <p className="text-[#D4AF37] font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center justify-between w-full sm:w-auto">
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
                          <FaMinus className="text-xs" />
                        </button>
                        <span className="text-white w-5 text-center">{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors">
                          <FaPlus className="text-xs" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-[#64748B] hover:text-red-400 transition-colors ml-2">
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="space-y-5">
                <div className="glass rounded-xl p-6 space-y-4">
                  <h3 className="font-playfair text-xl text-white font-semibold">Order Summary</h3>

                  {/* Coupon */}
                  {!coupon ? (
                    <div className="flex gap-2">
                      <input
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Coupon code"
                        className="luxury-input text-sm flex-1"
                      />
                      <button onClick={handleCoupon} className="btn-outline text-xs px-4 py-2.5 whitespace-nowrap flex items-center gap-1">
                        <FaTag /> Apply
                      </button>
                    </div>
                  ) : (
                    <div className="badge-gold">🎉 LUXE20 — 20% off applied!</div>
                  )}

                  <div className="space-y-3 text-sm border-t border-[#D4AF37]/10 pt-4">
                    <div className="flex justify-between text-[#94A3B8]"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount (20%)</span><span>-${discount.toFixed(2)}</span></div>}
                    <div className="flex justify-between text-[#94A3B8]"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
                    <div className="flex justify-between text-[#94A3B8]"><span>Delivery</span><span>${delivery.toFixed(2)}</span></div>
                    <div className="flex justify-between text-white font-bold text-lg border-t border-[#D4AF37]/10 pt-3">
                      <span>Total</span><span className="text-[#D4AF37]">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button onClick={handleOrder} className="btn-primary w-full justify-center">
                    Place Order — ${total.toFixed(2)}
                  </button>

                  <p className="text-[#475569] text-xs text-center">🔒 Secure checkout. Free cancellation.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
