import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Lock, ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import { Link } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", street: "", city: "", state: "", zip: "", country: "United States",
    cardNumber: "", expiry: "", cvc: "", cardName: "",
  });

  useEffect(() => {
    base44.entities.CartItem.list().then(setItems).finally(() => setLoading(false));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const subtotal = items.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    try {
      const orderNum = `ATL-${Date.now().toString(36).toUpperCase()}`;
      await base44.entities.Order.create({
        order_number: orderNum,
        status: "pending",
        items: items.map((i) => ({ name: i.product_name, qty: i.quantity || 1, price: i.price, color: i.color, size: i.size })),
        subtotal, shipping_cost: shipping, tax, total,
        shipping_address: { full_name: `${form.firstName} ${form.lastName}`, street: form.street, city: form.city, state: form.state, zip: form.zip, country: form.country },
        payment_method: "card",
      });
      for (const item of items) await base44.entities.CartItem.delete(item.id);
      navigate(`/order-confirmation?order=${orderNum}`);
    } catch {}
    setPlacing(false);
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>;

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Bag
        </Link>
        <h1 className="text-5xl font-black text-obsidian mb-12">Checkout</h1>

        <form onSubmit={placeOrder}>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {/* Contact */}
              <div className="sku-card p-8">
                <h2 className="text-lg font-bold text-obsidian mb-6">Contact</h2>
                <SkuInput label="Email" type="email" value={form.email} onChange={set("email")} placeholder="your@email.com" required />
              </div>

              {/* Shipping */}
              <div className="sku-card p-8">
                <h2 className="text-lg font-bold text-obsidian mb-6">Shipping Address</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <SkuInput label="First Name" value={form.firstName} onChange={set("firstName")} required />
                  <SkuInput label="Last Name" value={form.lastName} onChange={set("lastName")} required />
                </div>
                <SkuInput label="Street Address" value={form.street} onChange={set("street")} className="mt-5" required />
                <div className="grid sm:grid-cols-3 gap-5 mt-5">
                  <SkuInput label="City" value={form.city} onChange={set("city")} required />
                  <SkuInput label="State" value={form.state} onChange={set("state")} required />
                  <SkuInput label="ZIP Code" value={form.zip} onChange={set("zip")} required />
                </div>
              </div>

              {/* Payment */}
              <div className="sku-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-obsidian">Payment</h2>
                  <div className="flex items-center gap-1 text-xs text-obsidian/40">
                    <Lock className="w-3 h-3" /> Secured
                  </div>
                </div>
                <SkuInput label="Name on Card" value={form.cardName} onChange={set("cardName")} required />
                <SkuInput label="Card Number" value={form.cardNumber} onChange={set("cardNumber")} placeholder="4242 4242 4242 4242" className="mt-5" required />
                <div className="grid grid-cols-2 gap-5 mt-5">
                  <SkuInput label="Expiry" value={form.expiry} onChange={set("expiry")} placeholder="MM/YY" required />
                  <SkuInput label="CVC" value={form.cvc} onChange={set("cvc")} placeholder="123" required />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="sku-card p-8 sticky top-28">
                <h3 className="text-lg font-bold text-obsidian mb-6">Summary</h3>
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-obsidian/60 truncate flex-1 mr-2">{item.product_name} × {item.quantity || 1}</span>
                      <span className="font-semibold text-obsidian">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 border-t border-shadow-depth/20 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/50">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/50">Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-obsidian/50">Tax</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="h-px bg-shadow-depth/20" />
                  <div className="flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="text-xl font-black">${total.toFixed(2)}</span>
                  </div>
                </div>
                <SkuButton type="submit" size="lg" className="w-full mt-8" disabled={placing}>
                  {placing ? "Processing..." : `Place Order — $${total.toFixed(2)}`}
                </SkuButton>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}