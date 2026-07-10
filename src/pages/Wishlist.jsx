import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";
import { motion, AnimatePresence } from "framer-motion";

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try { setItems(await base44.entities.WishlistItem.list()); } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    await base44.entities.WishlistItem.delete(id);
    load();
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>;

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Saved</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Wishlist</h1>

        {items.length === 0 ? (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <Heart className="w-16 h-16 text-obsidian/20 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-obsidian mb-3">Your wishlist is empty</h2>
            <p className="text-obsidian/40 mb-8">Save items you love for later</p>
            <Link to="/shop"><SkuButton size="lg">Explore Shop</SkuButton></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div key={item.id} layout exit={{ opacity: 0, scale: 0.9 }} className="sku-card p-0 overflow-hidden">
                  <Link to={`/product/${item.product_id}`}>
                    <div className="aspect-square overflow-hidden rounded-t-[1.25rem]">
                      <img src={item.product_image} alt={item.product_name} className="w-full h-full object-cover" />
                    </div>
                  </Link>
                  <div className="p-5 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-obsidian text-sm truncate">{item.product_name}</h3>
                      <p className="font-bold text-obsidian mt-1">${item.price?.toFixed(2)}</p>
                    </div>
                    <button onClick={() => remove(item.id)} className="w-9 h-9 rounded-full sku-btn flex items-center justify-center">
                      <Trash2 className="w-4 h-4 text-obsidian/40" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}