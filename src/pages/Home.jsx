import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Scissors, Sparkles, MessageCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ProductCard from "@/components/products/ProductCard";
import SkuButton from "@/components/sku/SkuButton";

const promises = [
  { icon: Scissors, title: "Made in India", desc: "Handcrafted with love" },
  { icon: Sparkles, title: "Premium Fabrics", desc: "Quality you can feel" },
  { icon: Heart, title: "Made with Care", desc: "By Deepika & her team" },
  { icon: MessageCircle, title: "Easy Ordering", desc: "WhatsApp or Instagram DM" },
];

const categories = [
  { name: "Suits", path: "/shop?category=Suits" },
  { name: "Co-ord Sets", path: "/shop?category=Co-ord Sets" },
  { name: "Ethnic Wear", path: "/shop?category=Ethnic Wear" },
  { name: "Festive Wear", path: "/shop?category=Festive Wear" },
  { name: "Party Wear", path: "/shop?category=Party Wear" },
  { name: "Office Wear", path: "/shop?category=Office Wear" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const all = await base44.entities.Product.list("-created_date", 50);
        setFeatured(all.filter((p) => p.featured).slice(0, 4));
        setNewArrivals(all.filter((p) => p.new_arrival).slice(0, 4));
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 w-full py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
            >
              <p className="sku-micro mb-6 tracking-[0.2em]">Mehvar by Deepika</p>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-obsidian leading-[0.9] tracking-tight">
                Ethnic
                <br />
                Wear with
                <br />
                <span className="text-obsidian/30">Heart</span>
              </h1>
              <p className="text-lg text-obsidian/50 mt-8 max-w-md leading-relaxed">
                Handcrafted suits, co-ord sets, and festive ensembles — made in India with love by Deepika.
              </p>
              <div className="flex gap-4 mt-10">
                <Link to="/shop">
                  <SkuButton size="lg">
                    Shop Collection <ArrowRight className="inline ml-2 w-4 h-4" />
                  </SkuButton>
                </Link>
                <a href="https://wa.me/8178444703" target="_blank" rel="noopener noreferrer">
                  <SkuButton variant="secondary" size="lg">Order on WhatsApp</SkuButton>
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0, 0, 1] }}
              className="relative"
            >
              <div className="sku-card p-0 overflow-hidden rounded-3xl">
                <img
                  src="https://media.base44.com/images/public/6a503d9b4b66a7718ff81f17/2bed2a3ab_generated_image.png"
                  alt="Mehvar Creations ethnic wear"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 sku-card p-5">
                <p className="sku-micro mb-1">Made in India</p>
                <p className="text-2xl font-black text-obsidian">100%</p>
                <p className="text-xs text-obsidian/50">Handcrafted with Love</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="sku-card p-0">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {promises.map((p, i) => (
                <div key={p.title} className={`flex items-center gap-4 p-6 lg:p-8 ${i < promises.length - 1 ? "border-b lg:border-b-0 lg:border-r border-shadow-depth/20" : ""}`}>
                  <div className="w-12 h-12 rounded-2xl sku-concave flex items-center justify-center flex-shrink-0">
                    <p.icon className="w-5 h-5 text-obsidian/60" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-obsidian">{p.title}</p>
                    <p className="text-xs text-obsidian/40">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="sku-micro mb-3">Browse</p>
              <h2 className="text-4xl font-black text-obsidian">Categories</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-obsidian/50 hover:text-obsidian flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                <Link to={cat.path}>
                  <div className="sku-card text-center py-8 px-4 tray-hover">
                    <p className="font-semibold text-obsidian text-sm">{cat.name}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="sku-micro mb-3">Curated</p>
              <h2 className="text-4xl font-black text-obsidian">Featured Pieces</h2>
            </div>
            <Link to="/shop" className="text-sm font-medium text-obsidian/50 hover:text-obsidian flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" />
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featured.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="sku-concave rounded-3xl p-16 text-center">
              <p className="text-obsidian/40 text-sm">Featured products coming soon</p>
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="sku-micro mb-3">Just Landed</p>
              <h2 className="text-4xl font-black text-obsidian">New Arrivals</h2>
            </div>
            <Link to="/new-arrivals" className="text-sm font-medium text-obsidian/50 hover:text-obsidian flex items-center gap-1 transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" />
            </div>
          ) : newArrivals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {newArrivals.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="sku-concave rounded-3xl p-16 text-center">
              <p className="text-obsidian/40 text-sm">New arrivals coming soon</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="sku-card p-12 lg:p-20 text-center">
            <p className="sku-micro mb-4">The Mehvar Experience</p>
            <h2 className="text-4xl lg:text-5xl font-black text-obsidian mb-6">Crafted with Love, Made for You</h2>
            <p className="text-obsidian/50 max-w-xl mx-auto mb-10">
              Every piece in our collection is handcrafted in India using premium fabrics, blending traditional aesthetics with contemporary style.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link to="/collections">
                <SkuButton size="lg">Explore Collections</SkuButton>
              </Link>
              <a href="https://instagram.com/mehvar.creations" target="_blank" rel="noopener noreferrer">
                <SkuButton variant="secondary" size="lg">Follow on Instagram</SkuButton>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}