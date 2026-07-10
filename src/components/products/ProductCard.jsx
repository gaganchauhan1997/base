import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import SkuBadge from "@/components/sku/SkuBadge";

export default function ProductCard({ product }) {
  const image = product.images?.[0] || "https://placehold.co/400x400/E8EAEF/1A1A1A?text=Product";

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="sku-card overflow-hidden p-0">
          {/* Image tray */}
          <div className="relative aspect-square overflow-hidden rounded-t-[1.25rem]">
            <img
              src={image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-sku group-hover:scale-105"
            />
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.new_arrival && <SkuBadge>New</SkuBadge>}
              {product.on_sale && <SkuBadge variant="sale">Sale</SkuBadge>}
            </div>
            {/* Wishlist */}
            <button
              onClick={(e) => e.preventDefault()}
              className="absolute top-4 right-4 w-9 h-9 rounded-full sku-glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <Heart className="w-4 h-4 text-obsidian" />
            </button>
          </div>
          {/* Info */}
          <div className="p-5">
            <p className="sku-micro mb-1">{product.category}</p>
            <h3 className="font-semibold text-obsidian text-sm truncate">{product.name}</h3>
            <div className="flex items-center gap-2 mt-2">
              {product.on_sale && product.sale_price ? (
                <>
                  <span className="font-bold text-obsidian">${product.sale_price.toFixed(2)}</span>
                  <span className="text-xs text-obsidian/40 line-through">${product.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="font-bold text-obsidian">${product.price.toFixed(2)}</span>
              )}
            </div>
            {/* Color dots */}
            {product.colors && product.colors.length > 0 && (
              <div className="flex gap-1.5 mt-3">
                {product.colors.slice(0, 4).map((c) => (
                  <span
                    key={c}
                    className="w-3.5 h-3.5 rounded-full border border-shadow-depth/30"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}