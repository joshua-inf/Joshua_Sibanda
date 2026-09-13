"use client";

import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-stone-50 dark:bg-stone-950 transition-colors duration-300">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-sm font-body font-medium tracking-wider uppercase text-ink-200 dark:text-ink-100 mb-4">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-heading font-medium text-ink-900 dark:text-stone-50">
            Let's Connect
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            <p className="text-ink-500 dark:text-ink-200 leading-relaxed font-body">
              I'm always interested in new opportunities, collaborations,
              and discussions about technology. Whether you have a project
              in mind or just want to say hello, feel free to reach out.
            </p>
            <div className="space-y-3 text-ink-500 dark:text-ink-200 font-body text-sm">
              <p className="flex items-center gap-2">
                <span>📍</span> Based in Zambia
              </p>
              <p className="flex items-center gap-2">
                <span>💼</span> Open to freelance opportunities
              </p>
              <p className="flex items-center gap-2">
                <span>🚀</span> Passionate about meaningful projects
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-stone-50 dark:bg-stone-900 p-8 rounded-lg border border-stone-200 dark:border-stone-800 transition-colors duration-300">
            <div>
              <label htmlFor="name" className="block text-sm font-body font-medium text-ink-500 dark:text-ink-200 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg text-ink-900 dark:text-stone-100 placeholder-ink-200 dark:placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-ink-900 dark:focus:ring-stone-300 focus:border-transparent transition-all font-body text-sm"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-body font-medium text-ink-500 dark:text-ink-200 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg text-ink-900 dark:text-stone-100 placeholder-ink-200 dark:placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-ink-900 dark:focus:ring-stone-300 focus:border-transparent transition-all font-body text-sm"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-body font-medium text-ink-500 dark:text-ink-200 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg text-ink-900 dark:text-stone-100 placeholder-ink-200 dark:placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-ink-900 dark:focus:ring-stone-300 focus:border-transparent transition-all resize-vertical font-body text-sm"
                placeholder="Your message..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-ink-900 hover:bg-ink-800 text-white rounded-lg transition-all font-body font-medium text-sm"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;