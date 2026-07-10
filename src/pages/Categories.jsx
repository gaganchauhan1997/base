import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Suits", desc: "Elegant suit sets crafted in premium fabrics for everyday grace" },
  { name: "Co-ord Sets", desc: "Perfectly matched co-ord sets for effortless style" },
  { name: "Ethnic Wear", desc: "Traditional Indian ethnic wear with a contemporary touch" },
  { name: "Festive Wear", desc: "Celebrate every occasion in vibrant festive ensembles" },
  { name: "Party Wear", desc: "Statement pieces designed to turn heads at any gathering" },
  { name: "Office Wear", desc: "Sophisticated ethnic office wear for the modern professional" },
];

export default function Categories() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Browse</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Categories</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Link to={`/shop?category=${cat.name}`}>
                <div className="sku-card p-8 h-full tray-hover group">
                  <h3 className="text-2xl font-bold text-obsidian mb-3">{cat.name}</h3>
                  <p className="text-sm text-obsidian/40 leading-relaxed mb-6">{cat.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-obsidian/50 group-hover:text-obsidian transition-colors">
                    Shop Now <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}