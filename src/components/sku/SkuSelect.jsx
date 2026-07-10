import React from "react";
import { ChevronDown } from "lucide-react";

export default function SkuSelect({ label, value, onChange, options, className = "" }) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="sku-micro font-semibold text-obsidian/70">{label}</label>}
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="w-full px-5 py-3.5 rounded-xl sku-input text-obsidian font-medium text-sm focus:outline-none appearance-none cursor-pointer transition-all duration-200"
        >
          {options.map((opt) => (
            <option key={typeof opt === "string" ? opt : opt.value} value={typeof opt === "string" ? opt : opt.value}>
              {typeof opt === "string" ? opt : opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-obsidian/40 pointer-events-none" />
      </div>
    </div>
  );
}