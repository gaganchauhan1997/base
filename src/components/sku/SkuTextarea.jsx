import React from "react";

export default function SkuTextarea({ label, value, onChange, placeholder, rows = 4, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="sku-micro font-semibold text-obsidian/70">{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-5 py-3.5 rounded-xl sku-input text-obsidian placeholder:text-obsidian/30 font-medium text-sm focus:outline-none resize-none transition-all duration-200"
      />
    </div>
  );
}