import React, { useState } from "react";
import { MessageCircle, Instagram, MapPin, Send } from "lucide-react";
import SkuButton from "@/components/sku/SkuButton";
import SkuInput from "@/components/sku/SkuInput";
import SkuTextarea from "@/components/sku/SkuTextarea";
import { useToast } from "@/components/ui/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast({ title: "Message sent", description: "We'll get back to you soon. For faster response, message us on WhatsApp!" });
    setForm({ name: "", email: "", subject: "", message: "" });
    setSending(false);
  };

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Get in Touch</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Contact</h1>
        <p className="text-obsidian/40 mb-12">We'd love to hear from you — reach out anytime!</p>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form onSubmit={submit} className="sku-card p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <SkuInput label="Name" value={form.name} onChange={set("name")} required />
                <SkuInput label="Email" type="email" value={form.email} onChange={set("email")} required />
              </div>
              <SkuInput label="Subject" value={form.subject} onChange={set("subject")} required />
              <SkuTextarea label="Message" value={form.message} onChange={set("message")} rows={6} required />
              <SkuButton type="submit" disabled={sending}>
                <Send className="inline w-4 h-4 mr-2" />{sending ? "Sending..." : "Send Message"}
              </SkuButton>
            </form>
          </div>

          <div className="space-y-6">
            <a href="https://wa.me/8178444703" target="_blank" rel="noopener noreferrer">
              <div className="sku-card p-6 tray-hover">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl sku-concave flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-obsidian/50" />
                  </div>
                  <div>
                    <p className="sku-micro text-[10px] mb-1">WhatsApp</p>
                    <p className="text-sm font-medium text-obsidian">8178444703</p>
                    <p className="text-xs text-obsidian/40 mt-1">Tap to chat with us</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="https://instagram.com/mehvar.creations" target="_blank" rel="noopener noreferrer">
              <div className="sku-card p-6 tray-hover">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl sku-concave flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-4 h-4 text-obsidian/50" />
                  </div>
                  <div>
                    <p className="sku-micro text-[10px] mb-1">Instagram</p>
                    <p className="text-sm font-medium text-obsidian">@mehvar.creations</p>
                    <p className="text-xs text-obsidian/40 mt-1">DM us to order</p>
                  </div>
                </div>
              </div>
            </a>

            <div className="sku-card p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl sku-concave flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-obsidian/50" />
                </div>
                <div>
                  <p className="sku-micro text-[10px] mb-1">Location</p>
                  <p className="text-sm font-medium text-obsidian">Gaur City</p>
                  <p className="text-xs text-obsidian/40 mt-1">Greater Noida West, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}