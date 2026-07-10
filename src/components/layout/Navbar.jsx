import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Shop", path: "/shop" },
  { label: "New Arrivals", path: "/new-arrivals" },
  { label: "Collections", path: "/collections" },
  { label: "Sale", path: "/sale" },
  { label: "Blog", path: "/blog" },
];

export default function Navbar({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 sku-glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-obsidian flex items-center justify-center shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]">
                <span className="text-white font-black text-sm">M</span>
              </div>
              <span className="font-extrabold text-obsidian text-xl tracking-tight">MEHVAR</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm font-medium text-obsidian/60 hover:text-obsidian transition-colors duration-300 tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-full sku-btn flex items-center justify-center"
              >
                <Search className="w-4 h-4 text-obsidian" />
              </button>
              <Link
                to="/wishlist"
                className="w-10 h-10 rounded-full sku-btn flex items-center justify-center hidden sm:flex"
              >
                <Heart className="w-4 h-4 text-obsidian" />
              </Link>
              <Link
                to="/account"
                className="w-10 h-10 rounded-full sku-btn flex items-center justify-center hidden sm:flex"
              >
                <User className="w-4 h-4 text-obsidian" />
              </Link>
              <Link
                to="/cart"
                className="w-10 h-10 rounded-full sku-btn flex items-center justify-center relative"
              >
                <ShoppingBag className="w-4 h-4 text-obsidian" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-obsidian text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="w-10 h-10 rounded-full sku-btn flex items-center justify-center lg:hidden"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
              className="border-t border-white/20 overflow-hidden"
            >
              <form onSubmit={handleSearch} className="max-w-7xl mx-auto px-6 lg:px-16 py-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, collections..."
                  autoFocus
                  className="w-full px-6 py-4 rounded-2xl sku-input text-obsidian placeholder:text-obsidian/30 font-medium focus:outline-none text-lg"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-8 lg:hidden"
          >
            <div className="space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="block text-2xl font-bold text-obsidian py-3 border-b border-shadow-depth/20"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 pt-6">
                <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="sku-btn rounded-full px-6 py-3 text-sm font-medium">Wishlist</Link>
                <Link to="/account" onClick={() => setMobileOpen(false)} className="sku-btn rounded-full px-6 py-3 text-sm font-medium">Account</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}