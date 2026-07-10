import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, CreditCard, Package } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuBadge from "@/components/sku/SkuBadge";
import moment from "moment";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Order.get(id).then(setOrder).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>;
  if (!order) return <div className="max-w-4xl mx-auto px-6 py-32 text-center"><h1 className="text-3xl font-black text-obsidian">Order not found</h1></div>;

  const addr = order.shipping_address || {};

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/order-history" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Orders
        </Link>

        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="sku-micro mb-3">Order</p>
            <h1 className="text-4xl font-black text-obsidian font-mono">{order.order_number}</h1>
            <p className="text-sm text-obsidian/40 mt-2">{moment(order.created_date).format("MMMM D, YYYY [at] h:mm A")}</p>
          </div>
          <SkuBadge variant={order.status === "delivered" ? "success" : "default"}>{order.status}</SkuBadge>
        </div>

        {/* Items */}
        <div className="sku-card p-8 mb-6">
          <h2 className="font-bold text-obsidian mb-6 flex items-center gap-2"><Package className="w-5 h-5" /> Items</h2>
          <div className="space-y-4">
            {(order.items || []).map((item, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-shadow-depth/10 last:border-0">
                <div>
                  <p className="font-semibold text-obsidian text-sm">{item.name}</p>
                  <p className="text-xs text-obsidian/40">Qty: {item.qty} {item.color && `· ${item.color}`} {item.size && `· ${item.size}`}</p>
                </div>
                <p className="font-bold text-obsidian">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Address */}
          <div className="sku-card p-8">
            <h2 className="font-bold text-obsidian mb-4 flex items-center gap-2"><MapPin className="w-5 h-5" /> Shipping</h2>
            <p className="text-sm text-obsidian/60">{addr.full_name}</p>
            <p className="text-sm text-obsidian/60">{addr.street}</p>
            <p className="text-sm text-obsidian/60">{addr.city}, {addr.state} {addr.zip}</p>
            {order.tracking_number && (
              <div className="mt-4 sku-concave rounded-xl p-3">
                <p className="sku-micro text-[10px]">Tracking</p>
                <p className="font-mono font-semibold text-obsidian text-sm">{order.tracking_number}</p>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="sku-card p-8">
            <h2 className="font-bold text-obsidian mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm"><span className="text-obsidian/50">Subtotal</span><span className="font-semibold">${order.subtotal?.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-obsidian/50">Shipping</span><span className="font-semibold">{order.shipping_cost === 0 ? "Free" : `$${order.shipping_cost?.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-sm"><span className="text-obsidian/50">Tax</span><span className="font-semibold">${order.tax?.toFixed(2)}</span></div>
              <div className="h-px bg-shadow-depth/20" />
              <div className="flex justify-between"><span className="font-bold">Total</span><span className="text-xl font-black">${order.total?.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}