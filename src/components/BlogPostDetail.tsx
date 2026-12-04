"use client";

import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "../data/blogPosts";

interface BlogPostDetailProps {
  slug: string;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ slug }) => {
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text flex items-center justify-center">
        <div className="terminal-window max-w-md text-center p-8">
          <div className="terminal-header">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title">error.sh</span>
          </div>
          <div className="p-6">
            <h2 className="text-terminal-red font-terminal text-xl mb-4">ERROR 404</h2>
            <p className="text-terminal-textMuted font-mono mb-6">ARTICLE NOT FOUND IN LOG ARCHIVE</p>
            <Link href="/blog" className="btn-terminal btn-terminal-primary inline-block">
              RETURN TO BLOG INDEX
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const parseInlineCode = (text: string) => {
    const parts = text.split(/(`[^`]+`)/g);
    return parts.map((part, index) => {
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={index}
            className="bg-terminal-bg border border-terminal-border/50 px-1.5 py-0.5 text-terminal-green font-mono text-sm"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const parseContent = (content: string) => {
    const blocks = content.split("\n\n");
    return blocks.map((block, index) => {
      if (block.startsWith("[image: ") && block.endsWith("]")) {
        const src = block.replace("[image: ", "").slice(0, -1);
        return (
          <div
            key={index}
            className="my-8 terminal-window overflow-hidden"
          >
            <div className="terminal-header border-b border-terminal-border">
              <div className="terminal-dot terminal-dot-close" />
              <div className="terminal-dot terminal-dot-minimize" />
              <div className="terminal-dot terminal-dot-maximize" />
              <span className="terminal-title ml-3">figure_{index}.png</span>
            </div>
            <img
              src={src}
              alt="Article illustration"
              className="w-full h-auto object-cover object-top max-h-[400px] opacity-90"
              style={{ filter: 'contrast(1.05) brightness(0.95) saturate(0.85)' }}
            />
          </div>
        );
      }

      if (block.startsWith("```")) {
        const lines = block.split("\n");
        const language = lines[0].replace("```", "").trim() || "code";
        const code = lines.slice(1, -1).join("\n");
        return (
          <div
            key={index}
            className="terminal-window my-6 overflow-x-auto"
          >
            <div className="terminal-header border-b border-terminal-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="terminal-dot terminal-dot-close" />
                <div className="terminal-dot terminal-dot-minimize" />
                <div className="terminal-dot terminal-dot-maximize" />
              </div>
              <span className="terminal-title mr-3">{language}</span>
              <button
                className="btn-terminal text-xs px-2 py-1"
                onClick={() => navigator.clipboard.writeText(code)}
              >
                COPY
              </button>
            </div>
            <pre className="p-4 font-mono text-sm text-terminal-text overflow-x-auto">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      if (block.startsWith("### ")) {
        return (
          <h3
            key={index}
            className="text-terminal-green font-terminal text-lg uppercase tracking-wider mt-8 mb-4 flex items-center gap-2"
          >
            <span className="text-terminal-amber">&gt;</span> {block.replace("### ", "").toUpperCase()}
          </h3>
        );
      }
      if (block.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="text-terminal-green font-terminal text-xl uppercase tracking-wider mt-10 mb-4 flex items-center gap-2"
          >
            <span className="text-terminal-amber">&gt;</span> {block.replace("## ", "").toUpperCase()}
          </h2>
        );
      }

      if (block.trim().startsWith("- ")) {
        const items = block
          .split("\n")
          .map((item) => item.trim().replace("- ", ""));
        return (
          <ul key={index} className="my-4 space-y-2">
            {items.map((item, itemIdx) => (
              <li
                key={itemIdx}
                className="flex gap-3 text-terminal-textMuted font-mono text-sm leading-relaxed"
              >
                <span className="text-terminal-green font-terminal shrink-0">$</span>
                <span>{parseInlineCode(item)}</span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p key={index} className="text-terminal-textMuted font-mono text-sm leading-relaxed mb-6">
          {parseInlineCode(block)}
        </p>
      );
    });
  };

  return (
    <article className="min-h-screen pt-28 pb-20 bg-terminal-bg text-terminal-text">
      <div className="container max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-sm mb-8 group"
        >
          <span className="text-terminal-green">$</span>
          <span>cd ../</span>
          <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
          BACK TO LOG INDEX
        </Link>

        <div className="terminal-window">
          <div className="terminal-header border-b border-terminal-border">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title ml-3">{post.slug}.log</span>
          </div>

          <div className="p-6 space-y-6">
            <header className="border-b border-terminal-border/50 pb-6">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-terminal-green font-terminal">$</span>
                <span className="px-2 py-1 bg-terminal-bg border border-terminal-border/50 text-terminal-amber font-mono text-xs uppercase tracking-wider">
                  {post.category.toUpperCase()}
                </span>
                <span className="text-terminal-borderBright font-mono text-xs">•</span>
                <time className="text-terminal-textMuted font-mono text-xs">{post.publishedAt.toUpperCase()}</time>
                <span className="text-terminal-borderBright font-mono text-xs">•</span>
                <span className="text-terminal-textMuted font-mono text-xs">{post.readTime.toUpperCase()}</span>
              </div>

              <h1 className="text-terminal-text font-terminal text-2xl md:text-3xl leading-tight mb-6">
                {post.title}
              </h1>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-none bg-terminal-bg border border-terminal-border/50 flex items-center justify-center text-terminal-green text-xl font-bold">
                  JS
                </div>
                <div>
                  <p className="text-terminal-text font-terminal text-sm">{post.author.name}</p>
                  <p className="text-terminal-textMuted font-mono text-xs">AUTHOR</p>
                </div>
              </div>
            </header>

            {post.image && (
              <div className="relative">
                <div className="terminal-header border-b border-terminal-border">
                  <div className="terminal-dot terminal-dot-close" />
                  <div className="terminal-dot terminal-dot-minimize" />
                  <div className="terminal-dot terminal-dot-maximize" />
                  <span className="terminal-title ml-3">header.img</span>
                </div>
                <img
                  src={post.image?.src || post.image}
                  alt={post.title}
                  className="w-full h-auto object-cover object-top max-h-[400px] opacity-90"
                  style={{ filter: 'contrast(1.05) brightness(0.95) saturate(0.85)' }}
                />
              </div>
            )}

            <div className="border-t border-terminal-border/50 pt-6">
              {parseContent(post.content)}
            </div>

            <div className="border-t border-terminal-border/50 pt-6 flex justify-between items-center">
              <span className="text-terminal-textMuted font-mono text-xs">
                BROADCAST TO ZAMBIA TECH NETWORK
              </span>
              <Link
                href="/blog"
                className="text-terminal-textMuted hover:text-terminal-cyan transition-colors font-mono text-xs uppercase tracking-wider"
              >
                VIEW ALL ENTRIES →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPostDetail;