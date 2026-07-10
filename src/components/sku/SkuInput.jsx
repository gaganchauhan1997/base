import React from "react";

export default function SkuInput({ label, type = "text", value, onChange, placeholder, className = "", error, ...props }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="sku-micro font-semibold text-obsidian/70">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-5 py-3.5 rounded-xl sku-input text-obsidian placeholder:text-obsidian/30 font-medium text-sm focus:outline-none transition-all duration-200"
        {...props}
      />
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  );
}