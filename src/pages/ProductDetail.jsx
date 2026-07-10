import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, Star, ArrowLeft, Check, ShoppingBag } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";
import SkuBadge from "@/components/sku/SkuBadge";
import ProductCard from "@/components/products/ProductCard";
import { useToast } from "@/components/ui/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const { toast } = useToast();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const p = await base44.entities.Product.get(id);
        setProduct(p);
        const rel = await base44.entities.Product.filter({ category: p.category }, "-created_date", 5);
        setRelated(rel.filter((r) => r.id !== p.id).slice(0, 4));
      } catch {}
      setLoading(false);
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  const addToCart = async () => {
    if (!product) return;
    try {
      await base44.entities.CartItem.create({
        product_id: product.id,
        product_name: product.name,
        product_image: product.images?.[0] || "",
        price: product.on_sale && product.sale_price ? product.sale_price : product.price,
        quantity,
        color: product.colors?.[selectedColor] || "",
        size: product.sizes?.[selectedSize] || "",
      });
      setAdded(true);
      toast({ title: "Added to bag", description: `${product.name} × ${quantity}` });
      setTimeout(() => setAdded(false), 2000);
    } catch {}
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-32 text-center">
        <h1 className="text-3xl font-black text-obsidian mb-4">Product Not Found</h1>
        <Link to="/shop"><SkuButton>Back to Shop</SkuButton></Link>
      </div>
    );
  }

  const displayPrice = product.on_sale && product.sale_price ? product.sale_price : product.price;

  return (
    <div className="page-enter">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        {/* Breadcrumb */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-10">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Images */}
          <div>
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="sku-card p-0 overflow-hidden rounded-3xl mb-4"
            >
              <img
                src={product.images?.[activeImage] || ""}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </motion.div>
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden transition-all duration-300 ${
                      activeImage === i ? "sku-concave ring-2 ring-obsidian" : "sku-raised"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <p className="sku-micro">{product.category}</p>
              {product.new_arrival && <SkuBadge>New</SkuBadge>}
              {product.on_sale && <SkuBadge variant="sale">Sale</SkuBadge>}
            </div>
            <h1 className="text-4xl lg:text-5xl font-black text-obsidian mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating || 0) ? "fill-obsidian text-obsidian" : "text-shadow-depth"}`} />
                ))}
              </div>
              <span className="text-sm text-obsidian/50">{product.rating} ({product.review_count} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-3xl font-black text-obsidian">${displayPrice.toFixed(2)}</span>
              {product.on_sale && product.sale_price && (
                <span className="text-lg text-obsidian/30 line-through">${product.price.toFixed(2)}</span>
              )}
            </div>

            <p className="text-obsidian/60 leading-relaxed mb-10">{product.description}</p>

            {/* Material */}
            <div className="sku-concave rounded-2xl p-5 mb-8">
              <p className="sku-micro mb-1">Material</p>
              <p className="font-semibold text-obsidian">{product.material}</p>
            </div>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-8">
                <p className="sku-micro mb-3">Color</p>
                <div className="flex gap-3">
                  {product.colors.map((c, i) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(i)}
                      className={`w-10 h-10 rounded-full transition-all duration-300 ${
                        selectedColor === i ? "ring-2 ring-obsidian ring-offset-4 ring-offset-surface" : "sku-raised"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="sku-micro">Size</p>
                  <Link to="/size-guide" className="text-xs text-obsidian/40 hover:text-obsidian underline">Size Guide</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(i)}
                      className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                        selectedSize === i
                          ? "bg-obsidian text-white shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]"
                          : "sku-btn text-obsidian/60"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-10">
              <p className="sku-micro mb-3">Quantity</p>
              <div className="inline-flex items-center sku-concave rounded-full">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-obsidian/50 hover:text-obsidian transition-colors">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-bold text-obsidian">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-obsidian/50 hover:text-obsidian transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <SkuButton
                size="lg"
                variant={added ? "success" : "primary"}
                onClick={addToCart}
                className="flex-1"
              >
                {added ? <><Check className="inline w-5 h-5 mr-2" />Added to Bag</> : <><ShoppingBag className="inline w-5 h-5 mr-2" />Add to Bag — ${(displayPrice * quantity).toFixed(2)}</>}
              </SkuButton>
              <button className="w-14 h-14 rounded-full sku-btn flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-obsidian" />
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="text-3xl font-black text-obsidian mb-10">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}