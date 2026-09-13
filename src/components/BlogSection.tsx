import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "../data/blogPosts";

const BlogSection: React.FC = () => {
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section id="blog-section" className="py-24 bg-stone-100/50 dark:bg-stone-900/50 transition-colors duration-300">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <div>
            <p className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-4">
              Writing
            </p>
            <h2 className="text-4xl md:text-5xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-3">
              Latest Articles
            </h2>
            <p className="text-ink-500 dark:text-ink-200 font-body">
              Thoughts, guides, and insights on software development.
            </p>
          </div>
          <Link
            href="/blog"
            className="mt-4 md:mt-0 px-5 py-2.5 border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100 rounded-lg transition-all font-body font-medium text-sm text-center"
          >
            View All Posts
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <div
              key={post.id}
              className="bg-stone-50 dark:bg-stone-900 rounded-lg overflow-hidden border border-stone-200 dark:border-stone-800 hover:border-ink-900 dark:hover:border-stone-300 transition-all duration-300 flex flex-col h-full group"
            >
              {post.image && (
                <div className="h-48 overflow-hidden border-b border-stone-200 dark:border-stone-800">
                  <img
                    src={post.image?.src || post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 bg-stone-100 dark:bg-stone-800 text-ink-500 dark:text-ink-200 rounded-md text-xs font-body font-medium uppercase tracking-wider border border-stone-200 dark:border-stone-800">
                    {post.category}
                  </span>
                  <span className="text-xs text-ink-200 dark:text-ink-100 font-body">{post.readTime}</span>
                </div>

                <h3 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 mb-3 line-clamp-2 hover:text-ink-500 dark:hover:text-ink-200 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-ink-500 dark:text-ink-200 text-sm mb-6 leading-relaxed flex-grow line-clamp-3 font-body">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-stone-200 dark:border-stone-800 mt-auto">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs font-body font-medium text-ink-500 dark:text-ink-200">{post.author.name}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-body font-medium text-ink-900 dark:text-stone-100 hover:text-ink-500 dark:hover:text-ink-200 transition-colors inline-flex items-center gap-1 group"
                  >
                    Read Post
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;