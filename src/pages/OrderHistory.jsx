import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, ArrowLeft, ChevronRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import SkuButton from "@/components/sku/SkuButton";
import SkuBadge from "@/components/sku/SkuBadge";
import moment from "moment";

const statusColors = {
  pending: "default",
  processing: "default",
  shipped: "default",
  delivered: "success",
  cancelled: "sale",
};

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Order.list("-created_date", 50).then(setOrders).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>;

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/account" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Account
        </Link>
        <p className="sku-micro mb-3">History</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Orders</h1>

        {orders.length === 0 ? (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <Package className="w-16 h-16 text-obsidian/20 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-obsidian mb-3">No orders yet</h2>
            <Link to="/shop"><SkuButton>Start Shopping</SkuButton></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Link to={`/order/${order.id}`}>
                  <div className="sku-card p-6 tray-hover flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-mono font-bold text-obsidian">{order.order_number}</p>
                        <SkuBadge variant={statusColors[order.status] || "default"}>{order.status}</SkuBadge>
                      </div>
                      <p className="text-xs text-obsidian/40">{moment(order.created_date).format("MMMM D, YYYY")}</p>
                      <p className="text-xs text-obsidian/40 mt-1">{order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? "s" : ""}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-black text-obsidian">${order.total?.toFixed(2)}</p>
                      <ChevronRight className="w-5 h-5 text-obsidian/20 group-hover:text-obsidian transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}