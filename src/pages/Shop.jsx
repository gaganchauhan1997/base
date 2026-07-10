import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ProductCard from "@/components/products/ProductCard";
import SkuButton from "@/components/sku/SkuButton";
import SkuSelect from "@/components/sku/SkuSelect";

const categories = ["All", "Suits", "Co-ord Sets", "Ethnic Wear", "Festive Wear", "Party Wear", "Office Wear"];
const sortOptions = [
  { label: "Newest", value: "-created_date" },
  { label: "Price: Low to High", value: "price" },
  { label: "Price: High to Low", value: "-price" },
  { label: "Name A–Z", value: "name" },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(initialCat);
  const [sort, setSort] = useState("-created_date");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        let items;
        if (category !== "All") {
          items = await base44.entities.Product.filter({ category }, sort, 50);
        } else {
          items = await base44.entities.Product.list(sort, 50);
        }
        setProducts(items);
      } catch {}
      setLoading(false);
    };
    load();
  }, [category, sort]);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        {/* Header */}
        <div className="mb-12">
          <p className="sku-micro mb-3">The Collection</p>
          <h1 className="text-5xl font-black text-obsidian">Shop All</h1>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  category === cat
                    ? "bg-obsidian text-white shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]"
                    : "sku-btn text-obsidian/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="w-48">
            <SkuSelect
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              options={sortOptions}
            />
          </div>
        </div>

        {/* Products */}
        {loading ? (
          <div className="flex justify-center py-32">
            <div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" />
          </div>
        ) : products.length > 0 ? (
          <>
            <p className="text-sm text-obsidian/40 mb-8">{products.length} product{products.length !== 1 ? "s" : ""}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <p className="text-obsidian/40 text-lg font-medium">No products found in this category</p>
            <SkuButton variant="secondary" className="mt-6" onClick={() => setCategory("All")}>View All Products</SkuButton>
          </div>
        )}
      </div>
    </div>
  );
}