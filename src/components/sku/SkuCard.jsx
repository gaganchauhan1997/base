import React from "react";
import { motion } from "framer-motion";

export default function SkuCard({ children, className = "", hover = true, onClick }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      onClick={onClick}
      className={`sku-card p-6 ${hover ? "tray-hover cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}