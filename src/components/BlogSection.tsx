"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "../data/blogPosts";

const BlogSection: React.FC = () => {
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const [hoveredPost, setHoveredPost] = useState<string | null>(null);

  return (
    <section id="blog-section" className="py-24 relative" aria-labelledby="blog-heading">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          <div>
            <p className="section-subheader">$ tail -n 3 ./logs/blog/latest.log</p>
            <h2 id="blog-heading" className="section-header">LATEST ARTICLES</h2>
            <p className="text-terminal-textMuted font-mono text-sm">
              Thoughts, guides, and insights on software development.
            </p>
          </div>
          <Link
            href="/blog"
            className="btn-terminal self-start mt-4 md:mt-0"
          >
            cat ./logs/blog/all.log
          </Link>
        </div>

        <div className="terminal-window overflow-hidden">
          <div className="terminal-header border-b border-terminal-border px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="terminal-dot terminal-dot-close" />
              <div className="terminal-dot terminal-dot-minimize" />
              <div className="terminal-dot terminal-dot-maximize" />
            </div>
            <span className="terminal-title ml-3">blog.log — recent entries</span>
            <div className="ml-auto flex items-center gap-4 text-terminal-textMuted text-xs font-mono">
              <span>{latestPosts.length} entries</span>
              <span className="text-terminal-amber">● STREAMING</span>
            </div>
          </div>

          <div className="p-4 divide-y divide-terminal-border/50">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className={`group relative p-4 transition-colors duration-200 ${
                  hoveredPost === post.id ? 'bg-terminal-bg/50' : ''
                }`}
                onMouseEnter={() => setHoveredPost(post.id)}
                onMouseLeave={() => setHoveredPost(null)}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex flex-col items-start gap-1 sm:w-32 shrink-0">
                    <span className="text-terminal-green font-terminal text-lg">[</span>
                    <time
                      dateTime={post.publishedAt}
                      className="text-terminal-textMuted font-mono text-xs uppercase tracking-wider"
                    >
                      {post.publishedAt.toUpperCase()}
                    </time>
                    <span className="text-terminal-green font-terminal text-lg">]</span>
                    <span className="text-terminal-borderBright font-mono text-xs">
                      {post.readTime.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-1.5 py-0.5 bg-terminal-bg border border-terminal-border/50 text-terminal-amber font-mono text-xs uppercase tracking-wider">
                        {post.category.toUpperCase()}
                      </span>
                      {post.image && (
                        <span className="text-terminal-textMuted font-mono text-xs">[IMG]</span>
                      )}
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="group-hover:text-terminal-green transition-colors"
                    >
                      <h3 className="text-terminal-text hover:text-terminal-green font-terminal text-base md:text-lg leading-snug group-hover:underline">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="text-terminal-textMuted font-mono text-sm leading-relaxed mt-2 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-terminal-border/50">
                      <div className="flex items-center gap-2 text-terminal-textMuted font-mono text-xs">
                        <span className="w-5 h-5 rounded-none bg-terminal-border flex items-center justify-center text-terminal-green text-[10px] font-bold">
                          JS
                        </span>
                        <span>{post.author.name}</span>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="ml-auto text-terminal-textMuted hover:text-terminal-cyan transition-colors font-mono text-xs uppercase tracking-wider group-hover:underline"
                      >
                        READ POST
                        <span className="text-terminal-cyan ml-1">→</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {hoveredPost === post.id && post.image && (
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 sm:right-auto sm:left-full sm:ml-4 w-48 h-32 bg-terminal-bg border border-terminal-border/50 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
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