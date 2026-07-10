import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";

const stores = [
  { name: "New York Flagship", address: "123 Artisan Lane, SoHo, NY 10013", phone: "+1 (555) 234-5678", hours: "Mon–Sat 10AM–7PM, Sun 12PM–6PM" },
  { name: "Los Angeles Showroom", address: "456 Design Blvd, Arts District, LA 90013", phone: "+1 (555) 345-6789", hours: "Mon–Sat 10AM–8PM, Sun 11AM–6PM" },
  { name: "Chicago Studio", address: "789 Material St, West Loop, Chicago 60607", phone: "+1 (555) 456-7890", hours: "Mon–Sat 10AM–6PM, Sun Closed" },
  { name: "London Atelier", address: "12 Leather Lane, Farringdon, London EC1N 7RN", phone: "+44 20 7234 5678", hours: "Mon–Sat 10AM–7PM, Sun 12PM–5PM" },
];

export default function StoreLocator() {
  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-4xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Visit</p>
        <h1 className="text-5xl font-black text-obsidian mb-4">Our Stores</h1>
        <p className="text-obsidian/40 mb-12">Experience our products in person at one of our locations worldwide</p>

        <div className="space-y-6">
          {stores.map((store, i) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="sku-card p-8">
                <h2 className="text-xl font-bold text-obsidian mb-4">{store.name}</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-obsidian/40 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-obsidian/60">{store.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-obsidian/40 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-obsidian/60">{store.hours}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-obsidian/40 mt-0.5 flex-shrink-0" />
                    <a href={`tel:${store.phone}`} className="text-sm text-obsidian/60 hover:text-obsidian transition-colors">{store.phone}</a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}