import React from "react";
import { Link } from "react-router-dom";

const footerLinks = {
  Shop: [
    { label: "All Products", path: "/shop" },
    { label: "New Arrivals", path: "/new-arrivals" },
    { label: "Collections", path: "/collections" },
    { label: "Sale", path: "/sale" },
    { label: "Gift Cards", path: "/gift-cards" },
  ],
  Support: [
    { label: "Contact Us", path: "/contact" },
    { label: "FAQ", path: "/faq" },
    { label: "Shipping & Returns", path: "/shipping-returns" },
    { label: "Size Guide", path: "/size-guide" },
    { label: "Track Order", path: "/track-order" },
  ],
  Company: [
    { label: "About Us", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Store Locator", path: "/stores" },
    { label: "Careers", path: "/about" },
  ],
  Legal: [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms of Service", path: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-20">
        {/* Newsletter */}
        <div className="sku-card p-10 mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-obsidian">Join Mehvar Creations</h3>
              <p className="text-obsidian/50 text-sm mt-1">Exclusive access to new collections and festive offers.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-72 px-5 py-3 rounded-full sku-input text-sm font-medium text-obsidian placeholder:text-obsidian/30 focus:outline-none"
              />
              <button className="px-6 py-3 rounded-full bg-obsidian text-white text-sm font-semibold shadow-[4px_4px_10px_#b8c0d2,-4px_-4px_10px_#ffffff] hover:shadow-[2px_2px_6px_#b8c0d2,-2px_-2px_6px_#ffffff] transition-all duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="sku-micro font-bold text-obsidian mb-5">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.path + link.label}>
                    <Link to={link.path} className="text-sm text-obsidian/50 hover:text-obsidian transition-colors duration-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-shadow-depth/20">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="w-7 h-7 rounded-lg bg-obsidian flex items-center justify-center">
              <span className="text-white font-black text-xs">M</span>
            </div>
            <span className="font-bold text-obsidian text-sm">MEHVAR</span>
          </div>
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <a href="https://wa.me/8178444703" target="_blank" rel="noopener noreferrer" className="text-xs text-obsidian/40 hover:text-obsidian transition-colors">WhatsApp: 8178444703</a>
            <a href="https://instagram.com/mehvar.creations" target="_blank" rel="noopener noreferrer" className="text-xs text-obsidian/40 hover:text-obsidian transition-colors">@mehvar.creations</a>
          </div>
          <p className="text-xs text-obsidian/40">© 2026 Mehvar Creations. Made in India with love.</p>
        </div>
      </div>
    </footer>
  );
}