import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ProductCard from "@/components/products/ProductCard";
import { motion } from "framer-motion";

export default function CollectionDetail() {
  const { name } = useParams();
  const collectionName = name.charAt(0).toUpperCase() + name.slice(1);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Product.filter({ collection: collectionName }, "-created_date", 50)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [collectionName]);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/collections" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> All Collections
        </Link>
        <p className="sku-micro mb-3">Collection</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">{collectionName}</h1>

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
            <p className="text-obsidian/40">No products in this collection yet</p>
          </div>
        )}
      </div>
    </div>
  );
}