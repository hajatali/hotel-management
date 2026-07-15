import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaTimes, FaTrash, FaMinus, FaPlus, FaShoppingBag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function CartDrawer() {
  const {
    items, removeItem, updateQty, subtotal, tax, delivery, discount,
    total, isCartOpen, setIsCartOpen, coupon, setCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const handleCoupon = () => {
    if (couponInput.trim().toUpperCase() === 'LUXE20') {
      setCoupon('LUXE20');
    } else {
      alert('Invalid coupon code. Try LUXE20');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#111827] border-l border-[#D4AF37]/10 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/10">
              <h2 className="font-playfair text-xl font-semibold text-white">
                Your Order <span className="text-[#D4AF37]">({items.length})</span>
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="text-[#64748B] hover:text-white transition-colors">
                <FaTimes className="text-lg" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-20">
                  <FaShoppingBag className="text-5xl text-[#D4AF37]/20" />
                  <p className="text-[#64748B]">Your cart is empty</p>
                  <button onClick={() => setIsCartOpen(false)} className="btn-primary text-xs">
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-3 p-3 rounded-lg bg-[#1E293B] border border-[#D4AF37]/5">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm truncate">{item.name}</p>
                      <p className="text-[#D4AF37] text-sm font-semibold">${item.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-xs hover:bg-[#D4AF37]/10 transition-colors"
                        >
                          <FaMinus />
                        </button>
                        <span className="text-white text-sm w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] text-xs hover:bg-[#D4AF37]/10 transition-colors"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#64748B] hover:text-red-400 transition-colors self-start"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#D4AF37]/10 px-6 py-5 space-y-4">
                {/* Coupon */}
                {!coupon && (
                  <div className="flex gap-2">
                    <input
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (try LUXE20)"
                      className="luxury-input text-sm flex-1"
                    />
                    <button onClick={handleCoupon} className="btn-outline text-xs px-4 py-2.5 whitespace-nowrap">Apply</button>
                  </div>
                )}
                {coupon && (
                  <div className="badge-gold text-xs">🎉 LUXE20 applied — 20% off!</div>
                )}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span><span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Tax (10%)</span><span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#94A3B8]">
                    <span>Delivery</span><span>${delivery.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-base border-t border-[#D4AF37]/10 pt-2 mt-2">
                    <span>Total</span><span className="text-[#D4AF37]">${total.toFixed(2)}</span>
                  </div>
                </div>
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
