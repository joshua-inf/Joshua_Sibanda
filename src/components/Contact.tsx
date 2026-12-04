"use client";

import React, { useState, useRef } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    '$ ./scripts/contact.sh',
    '> INITIALIZING CONTACT PROTOCOL...',
    '> ESTABLISHING SECURE CHANNEL...',
    '> READY FOR INPUT',
    ''
  ]);
  const formRef = useRef<HTMLFormElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'NAME FIELD REQUIRED';
    if (!formData.email.trim()) newErrors.email = 'EMAIL FIELD REQUIRED';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'INVALID EMAIL FORMAT';
    if (!formData.message.trim()) newErrors.message = 'MESSAGE FIELD REQUIRED';
    else if (formData.message.trim().length < 10) newErrors.message = 'MESSAGE TOO SHORT (MIN 10 CHARS)';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addOutput = (line: string) => {
    setTerminalOutput(prev => [...prev, line]);
    setTimeout(() => {
      const terminal = terminalRef.current;
      if (terminal) {
        terminal.scrollTop = terminal.scrollHeight;
      }
    }, 0);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      addOutput('> ERROR: VALIDATION FAILED');
      return;
    }

    setSubmitStatus('submitting');
    addOutput('> TRANSMITTING MESSAGE...');
    addOutput(`> TO: ${formData.email}`);
    addOutput(`> FROM: ${formData.name}`);

    await new Promise(resolve => setTimeout(resolve, 1500));

    addOutput('> ENCRYPTING PAYLOAD...');
    await new Promise(resolve => setTimeout(resolve, 800));
    addOutput('> SENDING VIA SECURE CHANNEL...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    addOutput('> MESSAGE DELIVERED SUCCESSFULLY');
    addOutput('> CONNECTION TERMINATED');

    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setSubmitStatus('idle');
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 relative" aria-labelledby="contact-heading">
      <div className="container">
        <div className="mb-12">
          <p className="section-subheader">$ ./scripts/contact.sh --interactive</p>
          <h2 id="contact-heading" className="section-header">LET'S CONNECT</h2>
          <p className="text-terminal-textMuted font-mono text-sm leading-relaxed max-w-2xl">
            I'm always interested in new opportunities, collaborations, and discussions about technology.
            Whether you have a project in mind or just want to say hello, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="card-terminal">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-terminal-green font-terminal">[</span>
                <h3 className="text-terminal-text font-terminal text-sm uppercase tracking-wider">SYSTEM INFO</h3>
                <span className="text-terminal-green font-terminal">]</span>
              </div>
              <div className="space-y-3 text-terminal-textMuted font-mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>LOCATION: ZAMBIA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>STATUS: OPEN TO OPPORTUNITIES</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>FOCUS: FULL-STACK & CLOUD</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>RESPONSE TIME: &lt; 24 HOURS</span>
                </div>
              </div>
            </div>

            <div className="card-terminal">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-terminal-green font-terminal">[</span>
                <h3 className="text-terminal-text font-terminal text-sm uppercase tracking-wider">DIRECT CHANNELS</h3>
                <span className="text-terminal-green font-terminal">]</span>
              </div>
              <div className="space-y-3">
                <a
                  href="mailto:joshua.sibanda@email.com"
                  className="flex items-center gap-3 text-terminal-textMuted hover:text-terminal-green transition-colors font-mono text-sm group"
                >
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>MAILTO:JOSHUA.SIBANDA@EMAIL.COM</span>
                  <span className="ml-auto text-terminal-borderBright group-hover:text-terminal-green transition-colors">→</span>
                </a>
                <a
                  href="https://github.com/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-terminal-textMuted hover:text-terminal-blue transition-colors font-mono text-sm group"
                >
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>GITHUB.COM/JOSHUASIBANDA</span>
                  <span className="ml-auto text-terminal-borderBright group-hover:text-terminal-blue transition-colors">→</span>
                </a>
                <a
                  href="https://linkedin.com/in/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-terminal-textMuted hover:text-terminal-cyan transition-colors font-mono text-sm group"
                >
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>LINKEDIN.COM/IN/JOSHUASIBANDA</span>
                  <span className="ml-auto text-terminal-borderBright group-hover:text-terminal-cyan transition-colors">→</span>
                </a>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-terminal-textMuted hover:text-terminal-amber transition-colors font-mono text-sm group"
                >
                  <span className="text-terminal-green font-terminal">$</span>
                  <span>DOWNLOAD RESUME (PDF)</span>
                  <span className="ml-auto text-terminal-borderBright group-hover:text-terminal-amber transition-colors">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="card-terminal">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-terminal-green font-terminal">[</span>
                <h3 className="text-terminal-text font-terminal text-sm uppercase tracking-wider">SECURE MESSAGE QUEUE</h3>
                <span className="text-terminal-green font-terminal">]</span>
              </div>
              <div className={`flex items-center gap-2 px-2 py-1 text-xs font-terminal rounded-none ${
                submitStatus === 'submitting' ? 'bg-terminal-amber/20 text-terminal-amber' :
                submitStatus === 'success' ? 'bg-terminal-green/20 text-terminal-green' :
                submitStatus === 'error' ? 'bg-terminal-red/20 text-terminal-red' :
                'bg-terminal-border/30 text-terminal-textMuted'
              }`}>
                {submitStatus === 'submitting' && 'TRANSMITTING...'}
                {submitStatus === 'success' && 'MESSAGE SENT ✓'}
                {submitStatus === 'error' && 'TRANSMISSION FAILED ✗'}
                {submitStatus === 'idle' && 'STANDBY'}
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="label-terminal">
                  NAME <span className="text-terminal-green">[REQUIRED]</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`input-terminal ${errors.name ? 'border-terminal-red focus:border-terminal-red focus:ring-terminal-red' : ''}`}
                  placeholder="YOUR NAME"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-terminal-red font-mono text-xs" role="alert">
                    &gt; {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="label-terminal">
                  EMAIL <span className="text-terminal-green">[REQUIRED]</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`input-terminal ${errors.email ? 'border-terminal-red focus:border-terminal-red focus:ring-terminal-red' : ''}`}
                  placeholder="YOUR.EMAIL@EXAMPLE.COM"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-terminal-red font-mono text-xs" role="alert">
                    &gt; {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="label-terminal">
                  MESSAGE <span className="text-terminal-green">[REQUIRED, MIN 10 CHARS]</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`input-terminal resize-none ${errors.message ? 'border-terminal-red focus:border-terminal-red focus:ring-terminal-red' : ''}`}
                  placeholder="YOUR MESSAGE..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-terminal-red font-mono text-xs" role="alert">
                    &gt; {errors.message}
                  </p>
                )}
                <p className="mt-1 text-terminal-textMuted font-mono text-xs text-right">
                  {formData.message.length}/5000
                </p>
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="btn-terminal btn-terminal-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'submitting' ? (
                  '<> TRANSMITTING... <span className="animate-blink">_</span>'
                ) : (
                  '> SEND MESSAGE'
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-terminal-border/50">
              <div className="terminal-window" style={{ fontSize: '11px' }}>
                <div className="terminal-header border-b border-terminal-border px-3 py-2">
                  <div className="terminal-dot terminal-dot-close" />
                  <div className="terminal-dot terminal-dot-minimize" />
                  <div className="terminal-dot terminal-dot-maximize" />
                  <span className="terminal-title ml-2">transmission.log</span>
                </div>
                <div
                  ref={terminalRef}
                  className="p-3 h-48 overflow-y-auto font-terminal text-xs leading-relaxed"
                  role="log"
                  aria-live="polite"
                  aria-label="Transmission log"
                >
                  {terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-all ${
                        line.includes('ERROR') || line.includes('FAILED') ? 'text-terminal-red' :
                        line.includes('SUCCESS') || line.includes('DELIVERED') ? 'text-terminal-green' :
                        line.startsWith('>') ? 'text-terminal-amber' :
                        'text-terminal-textMuted'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                  {submitStatus === 'submitting' && (
                    <div className="text-terminal-green animate-pulse">&gt; PROCESSING...</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;