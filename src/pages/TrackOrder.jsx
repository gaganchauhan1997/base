import React, { useState } from "react";
import { Package, Search, CheckCircle, Truck, MapPin, Clock } from "lucide-react";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import { base44 } from "@/api/base44Client";
import SkuBadge from "@/components/sku/SkuBadge";
import moment from "moment";

const statusSteps = ["pending", "processing", "shipped", "delivered"];
const stepIcons = { pending: Clock, processing: Package, shipped: Truck, delivered: CheckCircle };

export default function TrackOrder() {
  const [orderNum, setOrderNum] = useState("");
  const [order, setOrder] = useState(null);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setSearching(true);
    setSearched(true);
    try {
      const orders = await base44.entities.Order.filter({ order_number: orderNum.trim() });
      setOrder(orders[0] || null);
    } catch { setOrder(null); }
    setSearching(false);
  };

  const currentStep = order ? statusSteps.indexOf(order.status) : -1;

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Tracking</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Track Order</h1>
        <p className="text-obsidian/40 mb-12">Enter your order number to see the latest status</p>

        <form onSubmit={search} className="flex gap-3 mb-12">
          <div className="flex-1">
            <SkuInput
              value={orderNum}
              onChange={(e) => setOrderNum(e.target.value)}
              placeholder="ATL-XXXXXXXX"
              required
            />
          </div>
          <SkuButton type="submit" disabled={searching}>
            <Search className="inline w-4 h-4 mr-1" />{searching ? "Searching..." : "Track"}
          </SkuButton>
        </form>

        {searched && !searching && (
          order ? (
            <div className="sku-card p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="font-mono font-bold text-obsidian text-lg">{order.order_number}</p>
                  <p className="text-xs text-obsidian/40">{moment(order.created_date).format("MMMM D, YYYY")}</p>
                </div>
                <SkuBadge variant={order.status === "delivered" ? "success" : "default"}>{order.status}</SkuBadge>
              </div>

              {/* Progress */}
              <div className="flex items-center justify-between mb-10">
                {statusSteps.map((step, i) => {
                  const Icon = stepIcons[step];
                  const isActive = i <= currentStep;
                  return (
                    <React.Fragment key={step}>
                      <div className="flex flex-col items-center gap-2">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                          isActive ? "bg-obsidian text-white shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]" : "sku-concave text-obsidian/30"
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`text-[10px] font-bold tracking-wider uppercase ${isActive ? "text-obsidian" : "text-obsidian/30"}`}>
                          {step}
                        </span>
                      </div>
                      {i < statusSteps.length - 1 && (
                        <div className={`flex-1 h-0.5 mx-2 ${i < currentStep ? "bg-obsidian" : "bg-shadow-depth/30"}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {order.tracking_number && (
                <div className="sku-concave rounded-2xl p-5">
                  <p className="sku-micro text-[10px] mb-1">Tracking Number</p>
                  <p className="font-mono font-bold text-obsidian">{order.tracking_number}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="sku-concave rounded-3xl p-16 text-center">
              <Package className="w-12 h-12 text-obsidian/20 mx-auto mb-4" />
              <p className="text-obsidian/40">No order found with that number</p>
              <p className="text-xs text-obsidian/30 mt-2">Please check the number and try again</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}