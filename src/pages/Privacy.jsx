import React from "react";

const sections = [
  { title: "Information We Collect", content: "We collect information you provide directly — such as your name, email, shipping address, and payment details when you make a purchase. We also automatically collect device information, IP address, and browsing behavior through cookies and similar technologies." },
  { title: "How We Use Your Information", content: "We use your information to process orders, communicate about your purchases, improve our products and services, personalize your shopping experience, and send marketing communications (with your consent)." },
  { title: "Information Sharing", content: "We share your information only with service providers who help us operate our business (payment processors, shipping carriers, email services). We never sell your personal information to third parties." },
  { title: "Data Security", content: "We implement industry-standard security measures including SSL encryption, secure payment processing through PCI-compliant providers, and regular security audits to protect your personal information." },
  { title: "Your Rights", content: "You have the right to access, correct, or delete your personal information. You can opt out of marketing communications at any time. For data deletion requests, contact us at privacy@atelier.com." },
  { title: "Cookies", content: "We use essential cookies for site functionality and analytics cookies to understand how visitors interact with our website. You can manage cookie preferences in your browser settings." },
  { title: "Changes to This Policy", content: "We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the 'last updated' date." },
];

export default function Privacy() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Legal</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Privacy Policy</h1>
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