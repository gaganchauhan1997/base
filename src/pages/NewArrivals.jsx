import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import ProductCard from "@/components/products/ProductCard";
import { motion } from "framer-motion";

export default function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Product.filter({ new_arrival: true }, "-created_date", 50).then(setProducts).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Just Landed</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">New Arrivals</h1>
        <p className="text-obsidian/40 mb-12">The latest additions to our collection</p>

        {loading ? (
          <div className="flex justify-center py-32"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <p className="text-obsidian/40">New arrivals coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}