import React from "react";

const sections = [
  { title: "Acceptance of Terms", content: "By accessing and using the Atelier website and services, you accept and agree to be bound by these terms and conditions. If you do not agree, please do not use our services." },
  { title: "Products and Pricing", content: "All product descriptions, images, and prices are subject to change without notice. We make every effort to display colors and details accurately, but we cannot guarantee your monitor's display will be exact. Prices are in USD unless otherwise stated." },
  { title: "Orders and Payment", content: "We reserve the right to refuse or cancel any order. Payment is due at the time of purchase. We accept major credit cards, debit cards, and select digital payment methods." },
  { title: "Shipping and Delivery", content: "Shipping times are estimates and not guaranteed. We are not responsible for delays caused by carriers, customs, or other factors outside our control. Risk of loss passes to you upon delivery." },
  { title: "Returns and Refunds", content: "Please refer to our Shipping & Returns page for our complete return policy. All returns must comply with the stated conditions. Refunds are processed to the original payment method." },
  { title: "Intellectual Property", content: "All content on this website — including text, graphics, logos, images, and software — is the property of Atelier and is protected by intellectual property laws. Unauthorized use is prohibited." },
  { title: "Limitation of Liability", content: "Atelier shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our website or products, even if we have been advised of the possibility of such damages." },
  { title: "Governing Law", content: "These terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions." },
];

export default function Terms() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Legal</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Terms of Service</h1>
        <p className="text-sm text-obsidian/40 mb-12">Last updated: July 1, 2026</p>

        <div className="space-y-8">
          {sections.map((sec, i) => (
            <div key={sec.title} className="sku-card p-8">
              <h2 className="text-lg font-bold text-obsidian mb-3">{i + 1}. {sec.title}</h2>
              <p className="text-sm text-obsidian/50 leading-relaxed">{sec.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}