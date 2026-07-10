import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { base44 } from "@/api/base44Client";

export default function ShopLayout() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const loadCartCount = async () => {
      try {
        const items = await base44.entities.CartItem.list();
        setCartCount(items.reduce((sum, i) => sum + (i.quantity || 1), 0));
      } catch { setCartCount(0); }
    };
    loadCartCount();
    const unsub = base44.entities.CartItem.subscribe(() => loadCartCount());
    return unsub;
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar cartCount={cartCount} />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}