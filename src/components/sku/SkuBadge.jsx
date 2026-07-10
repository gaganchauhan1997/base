import React from "react";

export default function SkuBadge({ children, variant = "default" }) {
  const variants = {
    default: "bg-surface sku-raised text-obsidian/70",
    success: "bg-[#2D5A27] text-white shadow-[2px_2px_6px_#b8c0d2,-2px_-2px_6px_#ffffff]",
    sale: "bg-obsidian text-white shadow-[2px_2px_6px_#b8c0d2,-2px_-2px_6px_#ffffff]",
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${variants[variant]}`}>
      {children}
    </span>
  );
}