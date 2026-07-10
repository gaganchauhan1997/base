import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ProductCard from "@/components/products/ProductCard";
import { motion } from "framer-motion";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const search = async () => {
      setLoading(true);
      try {
        const all = await base44.entities.Product.list("-created_date", 100);
        const filtered = all.filter((p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          (p.description || "").toLowerCase().includes(q.toLowerCase()) ||
          (p.category || "").toLowerCase().includes(q.toLowerCase())
        );
        setResults(filtered);
      } catch {}
      setLoading(false);
    };
    if (q) search();
  }, [q]);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Search Results</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">"{q}"</h1>
        <p className="text-obsidian/40 mb-12">{results.length} result{results.length !== 1 ? "s" : ""} found</p>

        {loading ? (
          <div className="flex justify-center py-32"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {results.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <Search className="w-12 h-12 text-obsidian/20 mx-auto mb-4" />
            <p className="text-obsidian/40 text-lg font-medium">No products match your search</p>
            <Link to="/shop" className="text-sm text-obsidian/50 hover:text-obsidian mt-4 inline-block">Browse all products</Link>
          </div>
        )}
      </div>
    </div>
  );
}