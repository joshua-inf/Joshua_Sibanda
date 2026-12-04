"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "../data/blogPosts";

const BlogSection: React.FC = () => {
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const [hoveredPost, setHoveredPost] = useState<string | null>(null);

  return (
    <section id="blog-section" className="py-24 relative" aria-labelledby="blog-heading">
      <div className="grid-bg" aria-hidden="true" />
      <div className="grid-bg-pink" aria-hidden="true" style={{ opacity: 0.03 }} />
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div>
            <p className="section-subheader-synth">$ tail -n 3 ./logs/blog/latest.log</p>
            <h2 id="blog-heading" className="section-header-synth">LATEST ARTICLES</h2>
            <p className="text-synth-textDim font-mono text-sm">
              Thoughts, guides, and insights on software development.
            </p>
          </div>
          <Link
            href="/blog"
            className="btn-synth btn-synth-outline self-start mt-4 md:mt-0"
          >
            cat ./logs/blog/all.log
          </Link>
        </div>

        <div className="synth-window overflow-hidden">
          <div className="synth-header border-b border-synth-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="synth-dot synth-dot-close" />
              <div className="synth-dot synth-dot-minimize" />
              <div className="synth-dot synth-dot-maximize" />
            </div>
            <span className="synth-title ml-3">blog.log — recent entries</span>
            <div className="ml-auto flex items-center gap-4 text-synth-textDim text-xs font-mono">
              <span>{latestPosts.length} entries</span>
              <span className="text-synth-neonOrange animate-flicker">● STREAMING</span>
            </div>
          </div>

          <div className="p-4 divide-y divide-synth-border/30">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className={`group relative p-4 transition-colors duration-200 ${
                  hoveredPost === post.id ? 'bg-synth-neonPink/5' : ''
                }`}
                onMouseEnter={() => setHoveredPost(post.id)}
                onMouseLeave={() => setHoveredPost(null)}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex flex-col items-start gap-1 sm:w-32 shrink-0">
                    <span className="text-synth-neonGreen font-synth text-lg">[</span>
                    <time
                      dateTime={post.publishedAt}
                      className="text-synth-textDim font-mono text-xs uppercase tracking-wider"
                    >
                      {post.publishedAt.toUpperCase()}
                    </time>
                    <span className="text-synth-neonGreen font-synth text-lg">]</span>
                    <span className="text-synth-borderBright font-mono text-xs">
                      {post.readTime.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-1.5 py-0.5 bg-synth-bg border border-synth-border/30 text-synth-neonOrange font-mono text-xs uppercase tracking-wider">
                        {post.category.toUpperCase()}
                      </span>
                      {post.image && (
                        <span className="text-synth-textDim font-mono text-xs">[IMG]</span>
                      )}
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="group-hover:text-synth-neonGreen transition-colors"
                    >
                      <h3 className="text-synth-text hover:text-synth-neonGreen font-synth text-base md:text-lg leading-snug group-hover:underline">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-synth-textDim font-mono text-sm leading-relaxed mt-2 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-synth-border/30">
                      <div className="flex items-center gap-2 text-synth-textDim font-mono text-xs">
                        <span className="w-5 h-5 rounded-none bg-synth-border flex items-center justify-center text-synth-neonGreen text-[10px] font-bold">
                          JS
                        </span>
                        <span>{post.author.name}</span>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="ml-auto text-synth-textDim hover:text-synth-neonCyan transition-colors font-mono text-xs uppercase tracking-wider group-hover:underline"
                      >
                        READ ENTRY
                        <span className="text-synth-neonCyan ml-1">→</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {hoveredPost === post.id && post.image && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 sm:right-auto sm:left-full sm:ml-4 w-48 h-32 bg-synth-bg border border-synth-border/30 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    <img
                      src={post.image?.src || post.image}
                      alt={post.title}
                      className="w-full h-full object-cover opacity-60"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;