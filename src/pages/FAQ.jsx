import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What materials do you use?", a: "We use only the finest full-grain leathers sourced from heritage tanneries in Italy and France. Our metals are 316L surgical-grade stainless steel and 18k gold vermeil over recycled sterling silver." },
  { q: "How long does shipping take?", a: "Standard shipping takes 5-7 business days within the US. Express shipping (2-3 business days) is available at checkout. International orders typically arrive within 10-14 business days." },
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be in their original condition with tags attached. We provide free return shipping labels for domestic orders." },
  { q: "Do you offer repairs?", a: "Absolutely. Every Atelier product comes with a lifetime warranty. We'll repair or replace any item that shows a manufacturing defect, no matter when you purchased it." },
  { q: "How should I care for my leather goods?", a: "Store leather items in their dust bags when not in use. Apply a quality leather conditioner every 3-6 months. Avoid prolonged exposure to direct sunlight and water. Let wet leather dry naturally — never use heat." },
  { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries worldwide. International shipping rates and duties are calculated at checkout. We offer DDP (Delivered Duty Paid) for select countries." },
  { q: "Can I personalize my order?", a: "We offer monogramming and engraving on select products. Look for the 'Personalize' option on eligible product pages. Custom orders typically add 3-5 business days to processing time." },
  { q: "How do I track my order?", a: "Once your order ships, you'll receive an email with a tracking number. You can also track your order anytime through your account dashboard or our Track Order page." },
];

export default function FAQ() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Help</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">FAQ</h1>
        <p className="text-obsidian/40 mb-12">Frequently asked questions about our products and services</p>

        <div className="sku-card p-8">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-shadow-depth/20">
                <AccordionTrigger className="text-left font-semibold text-obsidian hover:text-obsidian/80 text-sm py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-obsidian/50 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}