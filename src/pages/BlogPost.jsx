import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ReactMarkdown from "react-markdown";
import moment from "moment";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const posts = await base44.entities.BlogPost.list("-created_date", 100);
        const found = posts.find((p) => p.slug === slug || p.id === slug);
        setPost(found || null);
      } catch {}
      setLoading(false);
    };
    load();
  }, [slug]);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="w-8 h-8 rounded-full border-2 border-obsidian/20 border-t-obsidian animate-spin" /></div>;
  if (!post) return <div className="max-w-3xl mx-auto px-6 py-32 text-center"><h1 className="text-3xl font-black text-obsidian">Post not found</h1></div>;

  return (
    <div className="page-enter min-h-screen">
      <article className="max-w-3xl mx-auto px-6 lg:px-16 py-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-obsidian/40 hover:text-obsidian transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> All Posts
        </Link>

        <p className="sku-micro mb-4">{moment(post.created_date).format("MMMM D, YYYY")} {post.author && `· ${post.author}`}</p>
        <h1 className="text-4xl lg:text-5xl font-black text-obsidian leading-tight mb-8">{post.title}</h1>

        {post.cover_image && (
          <div className="sku-card p-0 overflow-hidden rounded-3xl mb-10">
            <img src={post.cover_image} alt={post.title} className="w-full aspect-[16/9] object-cover" />
          </div>
        )}

        <div className="prose prose-lg max-w-none text-obsidian/70">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-10">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full sku-raised text-[10px] font-bold tracking-wider uppercase text-obsidian/50">
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}