import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import { useToast } from "@/components/ui/use-toast";

export default function Profile() {
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ full_name: "", phone: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    base44.auth.me().then((u) => {
      setUser(u);
      setForm({ full_name: u.full_name || "", phone: u.phone || "" });
    }).catch(() => {});
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await base44.auth.updateMe(form);
      toast({ title: "Profile updated" });
    } catch {}
    setSaving(false);
  };

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-2xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/account" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Account
        </Link>
        <p className="sku-micro mb-3">Settings</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Profile</h1>

        <form onSubmit={save}>
          <div className="sku-card p-8 space-y-6">
            <SkuInput label="Email" value={user?.email || ""} disabled />
            <SkuInput label="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Your name" />
            <SkuInput label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (555) 000-0000" />
            <SkuButton type="submit" disabled={saving}>
              <Save className="inline w-4 h-4 mr-2" />{saving ? "Saving..." : "Save Changes"}
            </SkuButton>
          </div>
        </form>
      </div>
    </div>
  );
}