import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import moment from "moment";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.BlogPost.list("-created_date", 20).then(setPosts).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter min-h-screen">
      <div className="max-w-5xl mx-auto px-6 lg:px-16 py-12">
        <p className="sku-micro mb-3">Journal</p>
        <h1 className="text-5xl font-black text-obsidian mb-12">The Atelier Blog</h1>

        {loading ? (
          <div className="flex justify-center py-32"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>
        ) : posts.length === 0 ? (
          <div className="sku-concave rounded-3xl p-20 text-center">
            <p className="text-obsidian/40 text-lg">Stories coming soon</p>
            <p className="text-xs text-obsidian/30 mt-2">We're crafting our first articles</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post, i) => (
              <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <Link to={`/blog/${post.slug || post.id}`}>
                  <div className="sku-card p-0 overflow-hidden tray-hover group">
                    {post.cover_image && (
                      <div className="aspect-[16/9] overflow-hidden rounded-t-[1.25rem]">
                        <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="sku-micro text-[10px] mb-2">{moment(post.created_date).format("MMM D, YYYY")} {post.author && `· ${post.author}`}</p>
                      <h2 className="text-lg font-bold text-obsidian mb-2">{post.title}</h2>
                      <p className="text-sm text-obsidian/40 line-clamp-2">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-obsidian/40 mt-4 group-hover:text-obsidian transition-colors">
                        Read More <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}