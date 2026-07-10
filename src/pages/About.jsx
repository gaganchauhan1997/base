import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SkuButton from "@/components/sku/SkuButton";
import { Heart, Scissors, Sparkles, MessageCircle } from "lucide-react";

const values = [
  { icon: Heart, title: "Made with Love", desc: "Every piece is crafted with personal care and attention by Deepika and her team, ensuring quality you can feel." },
  { icon: Scissors, title: "Handcrafted in India", desc: "All our garments are manufactured in India, supporting local artisans and traditional craftsmanship." },
  { icon: Sparkles, title: "Premium Fabrics", desc: "We source only the finest fabrics — soft, breathable, and beautiful — for pieces that last." },
  { icon: MessageCircle, title: "Personal Service", desc: "Order via WhatsApp or Instagram DM for a personalized shopping experience with direct guidance from Deepika." },
];

export default function About() {
  return (
    <div className="page-enter min-h-screen">
      {/* Hero */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="sku-micro mb-6 tracking-[0.2em]">Our Story</p>
            <h1 className="text-5xl lg:text-7xl font-black text-obsidian leading-[0.95] mb-8">
              Mehvar by Deepika
            </h1>
            <p className="text-lg text-obsidian/50 leading-relaxed">
              Mehvar Creations is an ethnic wear brand born from a passion for beautiful clothing and the joy of making women feel confident. Founded by Deepika in Gaur City, Greater Noida West, we create suits, co-ord sets, and festive wear that blend traditional Indian craftsmanship with contemporary style.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <p className="sku-micro mb-3">Principles</p>
          <h2 className="text-4xl font-black text-obsidian mb-12">What We Stand For</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="sku-card p-8 h-full">
                  <div className="w-10 h-10 rounded-xl sku-concave flex items-center justify-center mb-5">
                    <v.icon className="w-5 h-5 text-obsidian/50" />
                  </div>
                  <h3 className="text-xl font-bold text-obsidian mb-3">{v.title}</h3>
                  <p className="text-sm text-obsidian/50 leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="sku-card p-0">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { num: "156+", label: "Instagram Posts" },
                { num: "365+", label: "Happy Followers" },
                { num: "100%", label: "Made in India" },
                { num: "∞", label: "Love in Every Stitch" },
              ].map((s, i) => (
                <div key={s.label} className={`p-8 text-center ${i < 3 ? "border-b lg:border-b-0 lg:border-r border-shadow-depth/20" : ""}`}>
                  <p className="text-3xl font-black text-obsidian mb-1">{s.num}</p>
                  <p className="sku-micro text-[10px]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Review Highlight */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-16 text-center">
          <div className="sku-card p-10 lg:p-14">
            <p className="sku-micro mb-6">Customer Love</p>
            <p className="text-2xl lg:text-3xl font-bold text-obsidian leading-relaxed mb-6">
              "Thanks for giving me lots of compliments with this suit.. it's nice fabric and best suited me on arrival too.. love u deepa ji"
            </p>
            <p className="text-sm text-obsidian/40">— jyoti4844, happy customer</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-4xl font-black text-obsidian mb-6">Explore Our Collection</h2>
          <p className="text-obsidian/40 max-w-lg mx-auto mb-10">Discover ethnic wear crafted with love, made in India for the modern woman.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/shop"><SkuButton size="lg">Shop Now</SkuButton></Link>
            <a href="https://wa.me/8178444703" target="_blank" rel="noopener noreferrer">
              <SkuButton variant="secondary" size="lg">Order on WhatsApp</SkuButton>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}