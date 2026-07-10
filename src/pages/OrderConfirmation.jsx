import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Package } from "lucide-react";
import { motion } from "framer-motion";
import SkuButton from "@/components/sku/SkuButton";

export default function OrderConfirmation() {
  const params = new URLSearchParams(window.location.search);
  const orderNum = params.get("order") || "ATL-XXXXX";

  return (
    <div className="page-enter min-h-screen flex items-center justify-center py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="sku-card p-12 lg:p-16 max-w-lg w-full text-center mx-6"
      >
        <div className="w-20 h-20 rounded-full bg-[#2D5A27] flex items-center justify-center mx-auto mb-8 shadow-[4px_4px_10px_#b8c0d2,-4px_-4px_10px_#ffffff]">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-black text-obsidian mb-3">Order Confirmed</h1>
        <p className="text-obsidian/50 mb-2">Thank you for your purchase</p>
        <div className="sku-concave rounded-2xl p-5 my-8">
          <p className="sku-micro mb-1">Order Number</p>
          <p className="text-xl font-black text-obsidian font-mono">{orderNum}</p>
        </div>
        <p className="text-sm text-obsidian/40 mb-8">A confirmation email with tracking details will be sent to your inbox shortly.</p>
        <div className="flex flex-col gap-3">
          <Link to="/shop"><SkuButton size="lg" className="w-full">Continue Shopping</SkuButton></Link>
          <Link to="/order-history"><SkuButton variant="secondary" size="lg" className="w-full">View Orders</SkuButton></Link>
        </div>
      </motion.div>
    </div>
  );
}