import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Star, MessageSquare } from "lucide-react";
import { base44 } from "@/api/base44Client";
import moment from "moment";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Review.list("-created_date", 50).then(setReviews).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/account" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Account
        </Link>
        <p className="sku-micro mb-3">Feedback</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">Your Reviews</h1>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>
        ) : reviews.length === 0 ? (
          <div className="sku-concave rounded-3xl p-16 text-center">
            <MessageSquare className="w-12 h-12 text-obsidian/20 mx-auto mb-4" />
            <p className="text-obsidian/40 mb-2">No reviews yet</p>
            <p className="text-xs text-obsidian/30">Purchase a product to leave a review</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="sku-card p-6">
                <div className="flex items-center gap-2 mb-2">
                  {[1,2,3,4,5].map((s) => <Star key={s} className={`w-4 h-4 ${s <= r.rating ? "fill-obsidian text-obsidian" : "text-shadow-depth"}`} />)}
                </div>
                {r.title && <h3 className="font-semibold text-obsidian mb-1">{r.title}</h3>}
                <p className="text-sm text-obsidian/60 leading-relaxed">{r.content}</p>
                <p className="text-xs text-obsidian/30 mt-3">{moment(r.created_date).format("MMM D, YYYY")}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}