"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "../data/blogPosts";

const BlogSection: React.FC = () => {
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const [hoveredPost, setHoveredPost] = useState<string | null>(null);

  return (
    <section id="blog-section" className="scroll-mt-28 py-20 relative" aria-labelledby="blog-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
          <div>
            <p className="y2k-subheader">C:\JOSHUA\WEBLOG\LATEST.HTML</p>
            <h2 id="blog-heading" className="y2k-section-header">LATEST ARTICLES</h2>
            <p className="text-y2k-text font-y2k text-sm">
              Thoughts, guides, and insights on software development.
            </p>
          </div>
          <Link
            href="/blog"
            className="y2k-btn y2k-btn-outline self-start font-bold"
          >
            BROWSE ALL POSTS →
          </Link>
        </div>

        <div className="y2k-window overflow-hidden">
          <div className="y2k-header border-b-4 border-y2k-borderDark px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="y2k-button y2k-button-close" />
              <div className="y2k-button y2k-button-minimize" />
              <div className="y2k-button y2k-button-maximize" />
            </div>
            <span className="y2k-title ml-3">WEBLOG.HTML — RECENT ENTRIES</span>
            <div className="ml-auto flex items-center gap-3 text-white text-xs font-mono font-bold">
              <span>{latestPosts.length} entries</span>
              <span className="px-2 py-0.5 bg-y2k-text text-y2k-yellow border border-white/60">● LIVE</span>
            </div>
          </div>

          <div className="p-4 divide-y-2 divide-y2k-border/60">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className={`group relative p-4 transition-colors duration-200 ${
                  hoveredPost === post.id ? 'bg-y2k-pinkLight/25' : ''
                }`}
                onMouseEnter={() => setHoveredPost(post.id)}
                onMouseLeave={() => setHoveredPost(null)}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex flex-row sm:flex-col items-center sm:items-start gap-2 sm:gap-1 sm:w-36 shrink-0">
                    <time
                      dateTime={post.publishedAt}
                      className="px-2 py-0.5 bg-y2k-bgSecondary border-2 border-y2k-border text-y2k-text font-mono font-bold text-xs uppercase"
                    >
                      {post.publishedAt}
                    </time>
                    <span className="text-y2k-pinkDark font-mono font-bold text-xs">
                      {post.readTime.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 bg-y2k-bgSecondary border-2 border-y2k-border text-y2k-orangeDark font-pixel text-[10px] uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="block group-hover:text-y2k-pinkDark transition-colors"
                    >
                      <h3 className="text-y2k-text hover:text-y2k-pinkDark font-pixel text-sm md:text-base leading-snug group-hover:underline">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-y2k-textMuted font-mono text-sm leading-relaxed mt-2 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t-2 border-y2k-border/60">
                      <div className="flex items-center gap-2 text-y2k-text font-mono text-xs font-semibold">
                        <span className="w-6 h-6 bg-y2k-pink border-2 border-y2k-pinkDark flex items-center justify-center text-white text-[10px] font-pixel">
                          JS
                        </span>
                        <span>{post.author.name}</span>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="ml-auto text-y2k-blueDark hover:text-y2k-pinkDark transition-colors font-mono font-bold text-xs uppercase tracking-wider group-hover:underline"
                      >
                        READ ENTRY →
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;