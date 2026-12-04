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
    'C:\\JOSHUA> GUESTBOOK.CGI',
    '> INITIALIZING GUESTBOOK SERVER...',
    '> CONNECTED TO PORT 80',
    '> READY FOR YOUR MESSAGE!',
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
    <section id="contact" className="scroll-mt-28 py-20 relative" aria-labelledby="contact-heading">
      <div className="container">
        <div className="mb-12">
          <p className="y2k-subheader">C:\JOSHUA\GUESTBOOK.CGI</p>
          <h2 id="contact-heading" className="y2k-section-header">SIGN MY GUESTBOOK</h2>
          <p className="text-y2k-text font-y2k text-sm leading-relaxed max-w-2xl">
            I&apos;m always interested in new opportunities, collaborations, and discussions about technology.
            Whether you have a project in mind or just want to say hello, leave a note below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="y2k-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-y2k-pinkDark font-pixel">[</span>
                <h3 className="text-y2k-text font-pixel text-xs uppercase tracking-wider">WEBMASTER INFO</h3>
                <span className="text-y2k-pinkDark font-pixel">]</span>
              </div>
              <div className="space-y-3 text-y2k-text font-mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-y2k-limeDark font-pixel text-xs">★</span>
                  <span>LOCATION: LUSAKA, ZAMBIA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-y2k-limeDark font-pixel text-xs">★</span>
                  <span>STATUS: OPEN TO OPPORTUNITIES</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-y2k-limeDark font-pixel text-xs">★</span>
                  <span>FOCUS: FULL-STACK &amp; CLOUD</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-y2k-limeDark font-pixel text-xs">★</span>
                  <span>RESPONSE TIME: &lt; 24 HOURS</span>
                </div>
              </div>
            </div>

            <div className="y2k-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-y2k-pinkDark font-pixel">[</span>
                <h3 className="text-y2k-text font-pixel text-xs uppercase tracking-wider">DIRECT LINKS</h3>
                <span className="text-y2k-pinkDark font-pixel">]</span>
              </div>
              <div className="space-y-3">
                <a
                  href="mailto:joshua.sibanda@email.com"
                  className="flex items-center gap-3 text-y2k-text hover:text-y2k-pinkDark transition-colors font-mono font-semibold text-sm group"
                >
                  <span className="text-y2k-limeDark font-pixel text-xs">&gt;</span>
                  <span className="truncate">MAILTO:JOSHUA.SIBANDA@EMAIL.COM</span>
                  <span className="ml-auto text-y2k-pinkDark">→</span>
                </a>
                <a
                  href="https://github.com/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-y2k-text hover:text-y2k-blueDark transition-colors font-mono font-semibold text-sm group"
                >
                  <span className="text-y2k-limeDark font-pixel text-xs">&gt;</span>
                  <span className="truncate">GITHUB.COM/JOSHUASIBANDA</span>
                  <span className="ml-auto text-y2k-blueDark">→</span>
                </a>
                <a
                  href="https://linkedin.com/in/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-y2k-text hover:text-y2k-pinkDark transition-colors font-mono font-semibold text-sm group"
                >
                  <span className="text-y2k-limeDark font-pixel text-xs">&gt;</span>
                  <span className="truncate">LINKEDIN.COM/IN/JOSHUASIBANDA</span>
                  <span className="ml-auto text-y2k-pinkDark">→</span>
                </a>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-y2k-text hover:text-y2k-orangeDark transition-colors font-mono font-semibold text-sm group"
                >
                  <span className="text-y2k-limeDark font-pixel text-xs">&gt;</span>
                  <span>DOWNLOAD RESUME (PDF)</span>
                  <span className="ml-auto text-y2k-orangeDark">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="y2k-card">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-y2k-pinkDark font-pixel">[</span>
                <h3 className="text-y2k-text font-pixel text-xs uppercase tracking-wider">LEAVE A MESSAGE</h3>
                <span className="text-y2k-pinkDark font-pixel">]</span>
              </div>
              <div className={`flex items-center gap-2 px-2 py-1 text-[10px] font-pixel ${
                submitStatus === 'submitting' ? 'bg-y2k-yellow text-y2k-text border-2 border-y2k-orangeDark' :
                submitStatus === 'success' ? 'bg-y2k-lime text-y2k-text border-2 border-y2k-limeDark' :
                submitStatus === 'error' ? 'bg-y2k-pink text-white border-2 border-y2k-pinkDark' :
                'bg-y2k-bgSecondary text-y2k-text border-2 border-y2k-border'
              }`}>
                {submitStatus === 'submitting' && 'SENDING...'}
                {submitStatus === 'success' && 'SIGNED ✓'}
                {submitStatus === 'error' && 'FAILED ✗'}
                {submitStatus === 'idle' && 'STANDBY'}
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="y2k-label">
                  NAME <span className="text-y2k-pinkDark">[REQUIRED]</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`y2k-input ${errors.name ? 'border-y2k-pinkDark focus:border-y2k-pinkDark focus:ring-y2k-pinkDark' : ''}`}
                  placeholder="YOUR NAME"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-y2k-pinkDark font-mono font-bold text-xs" role="alert">
                    &gt; {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="y2k-label">
                  EMAIL <span className="text-y2k-pinkDark">[REQUIRED]</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`y2k-input ${errors.email ? 'border-y2k-pinkDark focus:border-y2k-pinkDark focus:ring-y2k-pinkDark' : ''}`}
                  placeholder="YOUR.EMAIL@EXAMPLE.COM"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-y2k-pinkDark font-mono font-bold text-xs" role="alert">
                    &gt; {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="y2k-label">
                  MESSAGE <span className="text-y2k-pinkDark">[REQUIRED, MIN 10 CHARS]</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`y2k-input resize-none ${errors.message ? 'border-y2k-pinkDark focus:border-y2k-pinkDark focus:ring-y2k-pinkDark' : ''}`}
                  placeholder="YOUR MESSAGE..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-y2k-pinkDark font-mono font-bold text-xs" role="alert">
                    &gt; {errors.message}
                  </p>
                )}
                <p className="mt-1 text-y2k-textMuted font-mono text-xs text-right">
                  {formData.message.length}/5000
                </p>
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="y2k-btn y2k-btn-primary w-full font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    TRANSMITTING... <span className="animate-blink">_</span>
                  </>
                ) : (
                  '✎ SIGN GUESTBOOK'
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t-2 border-y2k-border">
              <div className="y2k-window" style={{ fontSize: '11px' }}>
                <div className="y2k-header border-b-4 border-y2k-borderDark px-3 py-2">
                  <div className="y2k-button y2k-button-close" />
                  <div className="y2k-button y2k-button-minimize" />
                  <div className="y2k-button y2k-button-maximize" />
                  <span className="y2k-title ml-2">GUESTBOOK.LOG</span>
                </div>
                <div
                  ref={terminalRef}
                  className="p-3 h-40 overflow-y-auto font-mono text-xs leading-relaxed bg-white"
                  role="log"
                  aria-live="polite"
                  aria-label="Guestbook log"
                >
                  {terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-all ${
                        line.includes('ERROR') || line.includes('FAILED') ? 'text-y2k-pinkDark font-bold' :
                        line.includes('SUCCESS') || line.includes('DELIVERED') ? 'text-y2k-limeDark font-bold' :
                        line.startsWith('>') ? 'text-y2k-orangeDark' :
                        'text-y2k-text'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                  {submitStatus === 'submitting' && (
                    <div className="text-y2k-limeDark font-bold animate-blink">&gt; PROCESSING...</div>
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