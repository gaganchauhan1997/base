import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Package, MapPin, Heart, User, ChevronRight, LogOut, Settings } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";

const menuItems = [
  { icon: Package, label: "Order History", path: "/order-history", desc: "Track and review past orders" },
  { icon: MapPin, label: "Addresses", path: "/addresses", desc: "Manage shipping addresses" },
  { icon: Heart, label: "Wishlist", path: "/wishlist", desc: "Your saved items" },
  { icon: Settings, label: "Profile Settings", path: "/profile", desc: "Update your information" },
  { icon: User, label: "Reviews", path: "/reviews", desc: "Your product reviews" },
];

export default function Account() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const handleLogout = () => base44.auth.logout("/");

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Dashboard</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Account</h1>
        {user && <p className="text-obsidian/40 mb-12">Welcome back, {user.full_name || user.email}</p>}

        <div className="space-y-4">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={item.path}>
                <div className="sku-card p-6 tray-hover flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-2xl sku-concave flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-obsidian/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-obsidian">{item.label}</p>
                    <p className="text-xs text-obsidian/40">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-obsidian/20 group-hover:text-obsidian transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="mt-10 flex items-center gap-2 text-sm text-obsidian/40 hover:text-destructive transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );
}