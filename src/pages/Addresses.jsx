import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, MapPin } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import { useToast } from "@/components/ui/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function Addresses() {
  const { toast } = useToast();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: "", full_name: "", street: "", city: "", state: "", zip: "", country: "United States", phone: "" });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try { setAddresses(await base44.entities.Address.list()); } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await base44.entities.Address.create(form);
      setShowForm(false);
      setForm({ label: "", full_name: "", street: "", city: "", state: "", zip: "", country: "United States", phone: "" });
      toast({ title: "Address saved" });
      load();
    } catch {}
    setSaving(false);
  };

  const remove = async (id) => {
    await base44.entities.Address.delete(id);
    load();
  };

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/account" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Account
        </Link>
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="sku-micro mb-3">Manage</p>
            <h1 className="text-5xl font-black text-obsidian">Addresses</h1>
          </div>
          <SkuButton onClick={() => setShowForm(!showForm)} variant="secondary">
            <Plus className="inline w-4 h-4 mr-1" /> Add New
          </SkuButton>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={save}
              className="sku-card p-8 mb-8 overflow-hidden"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <SkuInput label="Label" value={form.label} onChange={set("label")} placeholder="Home, Work..." />
                <SkuInput label="Full Name" value={form.full_name} onChange={set("full_name")} required />
              </div>
              <SkuInput label="Street" value={form.street} onChange={set("street")} className="mt-5" required />
              <div className="grid sm:grid-cols-3 gap-5 mt-5">
                <SkuInput label="City" value={form.city} onChange={set("city")} required />
                <SkuInput label="State" value={form.state} onChange={set("state")} required />
                <SkuInput label="ZIP" value={form.zip} onChange={set("zip")} required />
              </div>
              <SkuInput label="Phone" value={form.phone} onChange={set("phone")} className="mt-5" />
              <div className="flex gap-3 mt-6">
                <SkuButton type="submit" disabled={saving}>{saving ? "Saving..." : "Save Address"}</SkuButton>
                <SkuButton variant="ghost" onClick={() => setShowForm(false)}>Cancel</SkuButton>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>
        ) : addresses.length === 0 ? (
          <div className="sku-concave rounded-3xl p-16 text-center">
            <MapPin className="w-12 h-12 text-obsidian/20 mx-auto mb-4" />
            <p className="text-obsidian/40">No saved addresses yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((a) => (
              <div key={a.id} className="sku-card p-6 flex items-start justify-between">
                <div>
                  {a.label && <p className="sku-micro text-[10px] mb-1">{a.label}</p>}
                  <p className="font-semibold text-obsidian">{a.full_name}</p>
                  <p className="text-sm text-obsidian/50">{a.street}</p>
                  <p className="text-sm text-obsidian/50">{a.city}, {a.state} {a.zip}</p>
                </div>
                <button onClick={() => remove(a.id)} className="w-9 h-9 rounded-full sku-btn flex items-center justify-center flex-shrink-0">
                  <Trash2 className="w-4 h-4 text-obsidian/40" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}