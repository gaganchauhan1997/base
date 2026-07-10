import React from "react";
import { Truck, RotateCcw, Globe, Clock } from "lucide-react";

const sections = [
  {
    icon: Truck,
    title: "Shipping",
    content: [
      { subtitle: "Domestic (US)", text: "Standard: 5-7 business days (Free over $150, otherwise $15). Express: 2-3 business days ($25). Overnight: Next business day ($45)." },
      { subtitle: "International", text: "Standard International: 10-14 business days ($30). Express International: 5-7 business days ($55). DDP available for EU, UK, Canada, and Australia." },
    ],
  },
  {
    icon: RotateCcw,
    title: "Returns",
    content: [
      { subtitle: "Return Policy", text: "We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original packaging with all tags attached." },
      { subtitle: "How to Return", text: "Log into your account, go to Order History, select the order, and click 'Start Return.' You'll receive a prepaid return label via email within 24 hours." },
      { subtitle: "Refunds", text: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The refund will be issued to your original payment method." },
    ],
  },
  {
    icon: Globe,
    title: "International Orders",
    content: [
      { subtitle: "Duties & Taxes", text: "For DDP countries, all duties and taxes are included in the checkout price. For non-DDP countries, you may be responsible for import duties upon delivery." },
    ],
  },
  {
    icon: Clock,
    title: "Processing Time",
    content: [
      { subtitle: "Standard Orders", text: "Orders placed before 2PM EST ship the same business day. After 2PM, they ship the next business day." },
      { subtitle: "Personalized Orders", text: "Monogrammed or engraved items require 3-5 additional business days for processing before shipping." },
    ],
  },
];

export default function ShippingReturns() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Policies</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Shipping & Returns</h1>

        <div className="space-y-8">
          {sections.map((sec) => (
            <div key={sec.title} className="sku-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl sku-concave flex items-center justify-center">
                  <sec.icon className="w-5 h-5 text-obsidian/50" />
                </div>
                <h2 className="text-xl font-bold text-obsidian">{sec.title}</h2>
              </div>
              <div className="space-y-5">
                {sec.content.map((c) => (
                  <div key={c.subtitle}>
                    <h3 className="font-semibold text-obsidian text-sm mb-1">{c.subtitle}</h3>
                    <p className="text-sm text-obsidian/50 leading-relaxed">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}