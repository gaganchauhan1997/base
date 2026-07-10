import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const data = await base44.entities.CartItem.list();
      setItems(data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const updateQty = async (item, delta) => {
    const newQty = (item.quantity || 1) + delta;
    if (newQty < 1) return removeItem(item.id);
    await base44.entities.CartItem.update(item.id, { quantity: newQty });
    load();
  };

  const removeItem = async (id) => {
    await base44.entities.CartItem.delete(id);
    load();
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * (i.quantity || 1), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" />
      </div>
    );
  }

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Your Selection</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <ShoppingBag className="w-16 h-16 text-obsidian/20 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-obsidian mb-3">Your bag is empty</h2>
            <p className="text-obsidian/40 mb-8">Discover our collection and add something beautiful</p>
            <Link to="/shop"><SkuButton size="lg">Continue Shopping</SkuButton></Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Items */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    exit={{ opacity: 0, x: -50 }}
                    className="sku-card p-0 flex flex-col sm:flex-row overflow-hidden"
                  >
                    <div className="w-full sm:w-36 h-36 flex-shrink-0">
                      <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover rounded-l-[1.25rem]" />
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-obsidian">{item.product_name}</h3>
                          <div className="flex gap-3 mt-1">
                            {item.color && (
                              <span className="flex items-center gap-1 text-xs text-obsidian/40">
                                <span className="w-3 h-3 rounded-full border border-shadow-depth/30" style={{ backgroundColor: item.color }} />
                              </span>
                            )}
                            {item.size && <span className="text-xs text-obsidian/40">{item.size}</span>}
                          </div>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="w-8 h-8 rounded-full sku-btn flex items-center justify-center">
                          <Trash2 className="w-3.5 h-3.5 text-obsidian/40" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="inline-flex items-center sku-concave rounded-full">
                          <button onClick={() => updateQty(item, -1)} className="w-9 h-9 flex items-center justify-center">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">{item.quantity || 1}</span>
                          <button onClick={() => updateQty(item, 1)} className="w-9 h-9 flex items-center justify-center">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-bold text-obsidian">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div>
              <div className="sku-card p-8 sticky top-28">
                <h3 className="text-lg font-bold text-obsidian mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/50">Subtotal</span>
                    <span className="font-semibold text-obsidian">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/50">Shipping</span>
                    <span className="font-semibold text-obsidian">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-obsidian/30">Free shipping on orders over $150</p>
                  )}
                  <div className="h-px bg-shadow-depth/20" />
                  <div className="flex justify-between">
                    <span className="font-bold text-obsidian">Total</span>
                    <span className="text-xl font-black text-obsidian">${total.toFixed(2)}</span>
                  </div>
                </div>
                <Link to="/checkout" className="block">
                  <SkuButton size="lg" className="w-full">
                    Checkout <ArrowRight className="inline ml-2 w-4 h-4" />
                  </SkuButton>
                </Link>
                <Link to="/shop" className="block mt-4 text-center text-sm text-obsidian/40 hover:text-obsidian transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}