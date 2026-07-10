import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

const collectionsMeta = [
  { name: "Festive", desc: "Vibrant ensembles for celebrations, festivals, and special occasions. Each piece is crafted to make you shine." },
  { name: "Celebration", desc: "Statement party wear that blends traditional Indian aesthetics with contemporary silhouettes." },
  { name: "Everyday", desc: "Comfortable, elegant ethnic wear for daily life. Understated pieces you'll reach for again and again." },
];

export default function Collections() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const load = async () => {
      const all = await base44.entities.Product.list("-created_date", 50);
      const c = {};
      all.forEach((p) => { if (p.collection) c[p.collection] = (c[p.collection] || 0) + 1; });
      setCounts(c);
    };
    load();
  }, []);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Curated</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Collections</h1>
        <div className="space-y-6">
          {collectionsMeta.map((col, i) => (
            <motion.div
              key={col.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/collection/${col.name.toLowerCase()}`}>
                <div className="sku-card p-10 lg:p-12 tray-hover group flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-black text-obsidian mb-3">{col.name}</h2>
                    <p className="text-obsidian/40 max-w-lg">{col.desc}</p>
                  </div>
                  <div className="flex items-center gap-6 flex-shrink-0">
                    <div className="sku-concave rounded-2xl px-6 py-4 text-center">
                      <p className="text-2xl font-black text-obsidian">{counts[col.name] || 0}</p>
                      <p className="sku-micro text-[10px]">Pieces</p>
                    </div>
                    <div className="w-12 h-12 rounded-full sku-btn flex items-center justify-center group-hover:bg-obsidian group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}