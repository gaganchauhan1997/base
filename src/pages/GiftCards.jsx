import React, { useState } from "react";
import { Gift } from "lucide-react";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import SkuTextarea from "@/components/sku/SkuTextarea";
import { base44 } from "@/api/base44Client";
import { useToast } from "@/components/ui/use-toast";
import { motion } from "framer-motion";

const amounts = [50, 100, 200, 500];

export default function GiftCards() {
  const { toast } = useToast();
  const [amount, setAmount] = useState(100);
  const [form, setForm] = useState({ recipientName: "", recipientEmail: "", senderName: "", message: "" });
  const [purchasing, setPurchasing] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const purchase = async (e) => {
    e.preventDefault();
    setPurchasing(true);
    try {
      const code = `ATL-GC-${Date.now().toString(36).toUpperCase()}`;
      await base44.entities.GiftCard.create({
        code, amount, balance: amount,
        recipient_email: form.recipientEmail,
        recipient_name: form.recipientName,
        sender_name: form.senderName,
        message: form.message,
      });
      toast({ title: "Gift card purchased!", description: `A $${amount} gift card has been sent to ${form.recipientEmail}` });
      setForm({ recipientName: "", recipientEmail: "", senderName: "", message: "" });
    } catch {}
    setPurchasing(false);
  };

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl sku-card flex items-center justify-center mx-auto mb-6">
            <Gift className="w-8 h-8 text-obsidian/40" />
          </div>
          <p className="sku-micro mb-3">The Perfect Gift</p>
          <h1 className="text-5xl font-black text-obsidian mb-4">Gift Cards</h1>
          <p className="text-obsidian/40">Give the gift of choice. Delivered instantly via email.</p>
        </div>

        <form onSubmit={purchase}>
          {/* Amount */}
          <div className="sku-card p-8 mb-6">
            <p className="sku-micro mb-4">Select Amount</p>
            <div className="flex flex-wrap gap-3">
              {amounts.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAmount(a)}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                    amount === a ? "bg-obsidian text-white shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]" : "sku-btn text-obsidian/60"
                  }`}
                >
                  ${a}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="sku-card p-8 space-y-5">
            <SkuInput label="Recipient Name" value={form.recipientName} onChange={set("recipientName")} required />
            <SkuInput label="Recipient Email" type="email" value={form.recipientEmail} onChange={set("recipientEmail")} required />
            <SkuInput label="Your Name" value={form.senderName} onChange={set("senderName")} required />
            <SkuTextarea label="Personal Message (Optional)" value={form.message} onChange={set("message")} rows={3} placeholder="Write a heartfelt message..." />
            <SkuButton type="submit" size="lg" className="w-full" disabled={purchasing}>
              {purchasing ? "Processing..." : `Purchase $${amount} Gift Card`}
            </SkuButton>
          </div>
        </form>
      </div>
    </div>
  );
}