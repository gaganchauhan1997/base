import React, { useState } from "react";
import { Ruler } from "lucide-react";

const guides = {
  Footwear: {
    headers: ["US", "EU", "UK", "CM"],
    rows: [
      ["7", "40", "6", "25"],
      ["8", "41", "7", "26"],
      ["9", "42", "8", "27"],
      ["10", "43", "9", "28"],
      ["11", "44", "10", "29"],
      ["12", "45", "11", "30"],
    ],
  },
  Belts: {
    headers: ["Size", "Waist (in)", "Waist (cm)"],
    rows: [
      ["80cm", "28-30", "71-76"],
      ["85cm", "30-32", "76-81"],
      ["90cm", "32-34", "81-86"],
      ["95cm", "34-36", "86-91"],
      ["100cm", "36-38", "91-97"],
    ],
  },
  Rings: {
    headers: ["Size", "Diameter (mm)", "Circumference (mm)"],
    rows: [
      ["S", "16.5", "51.8"],
      ["M", "17.3", "54.4"],
      ["L", "18.2", "57.1"],
    ],
  },
};

export default function SizeGuide() {
  const [active, setActive] = useState("Footwear");

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Reference</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Size Guide</h1>
        <p className="text-obsidian/40 mb-12">Find your perfect fit with our sizing charts</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {Object.keys(guides).map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                active === tab ? "bg-obsidian text-white shadow-[3px_3px_8px_#b8c0d2,-3px_-3px_8px_#ffffff]" : "sku-btn text-obsidian/60"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="sku-card p-0 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-shadow-depth/20">
                {guides[active].headers.map((h) => (
                  <th key={h} className="px-6 py-4 text-left sku-micro text-[10px] font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guides[active].rows.map((row, i) => (
                <tr key={i} className="border-b border-shadow-depth/10 last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-6 py-4 text-sm ${j === 0 ? "font-semibold text-obsidian" : "text-obsidian/60"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="sku-concave rounded-2xl p-6 mt-8 flex items-start gap-4">
          <Ruler className="w-5 h-5 text-obsidian/40 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-obsidian mb-1">Need help?</p>
            <p className="text-xs text-obsidian/40">If you're between sizes, we recommend sizing up. Contact our team for personalized sizing advice.</p>
          </div>
        </div>
      </div>
    </div>
  );
}