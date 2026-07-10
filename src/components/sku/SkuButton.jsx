import React from "react";
import { motion } from "framer-motion";

export default function SkuButton({ children, onClick, variant = "primary", size = "md", className = "", disabled = false, type = "button" }) {
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary: "bg-obsidian text-white shadow-[4px_4px_10px_#b8c0d2,-4px_-4px_10px_#ffffff] hover:shadow-[2px_2px_6px_#b8c0d2,-2px_-2px_6px_#ffffff]",
    secondary: "sku-btn text-obsidian",
    success: "bg-[#2D5A27] text-white shadow-[4px_4px_10px_#b8c0d2,-4px_-4px_10px_#ffffff]",
    ghost: "bg-transparent hover:bg-surface/50 text-obsidian",
  };

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full font-medium tracking-wide transition-all duration-200 ease-sku ${sizes[size]} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}
    >
      {children}
    </motion.button>
  );
}