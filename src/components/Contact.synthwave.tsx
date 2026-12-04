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
    '> INITIALIZING COMMS PROTOCOL...',
    '> ESTABLISHING ENCRYPTED CHANNEL...',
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
      <div className="grid-bg" aria-hidden="true" />
      <div className="grid-bg-pink" aria-hidden="true" style={{ opacity: 0.03 }} />
      <div className="container">
        <div className="mb-12">
          <p className="section-subheader-synth">$ ./scripts/contact.sh --interactive</p>
          <h2 id="contact-heading" className="section-header-synth">ESTABLISH COMMS LINK</h2>
          <p className="text-synth-textDim font-mono text-sm leading-relaxed max-w-2xl">
            I'm always interested in new opportunities, collaborations, and discussions about technology.
            Whether you have a project in mind or just want to say hello, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="synth-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-synth-neonGreen font-mono">[</span>
                <h3 className="text-synth-text font-synth text-sm uppercase tracking-wider">SYSTEM INFO</h3>
                <span className="text-synth-neonGreen font-mono">]</span>
              </div>
              <div className="space-y-3 text-synth-textDim font-mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>LOCATION: ZAMBIA</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>STATUS: OPEN TO OPPORTUNITIES</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>FOCUS: FULL-STACK & CLOUD</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>RESPONSE TIME: &lt; 24 HOURS</span>
                </div>
              </div>
            </div>

            <div className="synth-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-synth-neonGreen font-mono">[</span>
                <h3 className="text-synth-text font-synth text-sm uppercase tracking-wider">DIRECT CHANNELS</h3>
                <span className="text-synth-neonGreen font-mono">]</span>
              </div>
              <div className="space-y-3">
                <a
                  href="mailto:joshua.sibanda@email.com"
                  className="flex items-center gap-3 text-synth-textDim hover:text-synth-neonGreen transition-colors font-mono text-sm group"
                >
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>MAILTO:JOSHUA.SIBANDA@EMAIL.COM</span>
                  <span className="ml-auto text-synth-borderBright group-hover:text-synth-neonGreen transition-colors">→</span>
                </a>
                <a
                  href="https://github.com/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-synth-textDim hover:text-synth-neonBlue transition-colors font-mono text-sm group"
                >
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>GITHUB.COM/JOSHUASIBANDA</span>
                  <span className="ml-auto text-synth-borderBright group-hover:text-synth-neonBlue transition-colors">→</span>
                </a>
                <a
                  href="https://linkedin.com/in/joshuasibanda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-synth-textDim hover:text-synth-neonCyan transition-colors font-mono text-sm group"
                >
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>LINKEDIN.COM/IN/JOSHUASIBANDA</span>
                  <span className="ml-auto text-synth-borderBright group-hover:text-synth-neonCyan transition-colors">→</span>
                </a>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-synth-textDim hover:text-synth-neonOrange transition-colors font-mono text-sm group"
                >
                  <span className="text-synth-neonGreen font-mono">$</span>
                  <span>DOWNLOAD PERSONNEL FILE (PDF)</span>
                  <span className="ml-auto text-synth-borderBright group-hover:text-synth-neonOrange transition-colors">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="synth-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-synth-neonGreen font-mono">[</span>
                <h3 className="text-synth-text font-synth text-sm uppercase tracking-wider">SECURE MESSAGE QUEUE</h3>
                <span className="text-synth-neonGreen font-mono">]</span>
              </div>
              <div className={`flex items-center gap-2 px-2 py-1 text-xs font-mono rounded-none ${
                submitStatus === 'submitting' ? 'bg-synth-neonOrange/20 text-synth-neonOrange' :
                submitStatus === 'success' ? 'bg-synth-neonGreen/20 text-synth-neonGreen' :
                submitStatus === 'error' ? 'bg-synth-neonPink/20 text-synth-neonPink' :
                'bg-synth-border/30 text-synth-textDim'
              }`}>
                {submitStatus === 'submitting' && 'TRANSMITTING...'}
                {submitStatus === 'success' && 'MESSAGE SENT ✓'}
                {submitStatus === 'error' && 'TRANSMISSION FAILED ✗'}
                {submitStatus === 'idle' && 'STANDBY'}
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="label-synth">
                  NAME <span className="text-synth-neonGreen">[REQUIRED]</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`input-synth ${errors.name ? 'border-synth-neonPink focus:border-synth-neonPink focus:ring-synth-neonPink' : ''}`}
                  placeholder="YOUR NAME"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-synth-neonPink font-mono text-xs" role="alert">
                    &gt; {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="label-synth">
                  EMAIL <span className="text-synth-neonGreen">[REQUIRED]</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`input-synth ${errors.email ? 'border-synth-neonPink focus:border-synth-neonPink focus:ring-synth-neonPink' : ''}`}
                  placeholder="YOUR.EMAIL@EXAMPLE.COM"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-synth-neonPink font-mono text-xs" role="alert">
                    &gt; {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="label-synth">
                  MESSAGE <span className="text-synth-neonGreen">[REQUIRED, MIN 10 CHARS]</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className={`input-synth resize-none ${errors.message ? 'border-synth-neonPink focus:border-synth-neonPink focus:ring-synth-neonPink' : ''}`}
                  placeholder="YOUR MESSAGE..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  disabled={submitStatus === 'submitting'}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1 text-synth-neonPink font-mono text-xs" role="alert">
                    &gt; {errors.message}
                  </p>
                )}
                <p className="mt-1 text-synth-textDim font-mono text-xs text-right">
                  {formData.message.length}/5000
                </p>
              </div>

              <button
                type="submit"
                disabled={submitStatus === 'submitting'}
                className="btn-synth btn-synth-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'submitting' ? (
                  '<> TRANSMITTING... <span className="animate-flicker">_</span>'
                ) : (
                  '> TRANSMIT MESSAGE'
                )}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-synth-border/30">
              <div className="synth-window" style={{ fontSize: '11px' }}>
                <div className="synth-header border-b border-synth-border px-3 py-2">
                  <div className="synth-dot synth-dot-close" />
                  <div className="synth-dot synth-dot-minimize" />
                  <div className="synth-dot synth-dot-maximize" />
                  <span className="synth-title ml-2">transmission.log</span>
                </div>
                <div
                  ref={terminalRef}
                  className="p-3 h-48 overflow-y-auto font-mono text-xs leading-relaxed"
                  role="log"
                  aria-live="polite"
                  aria-label="Transmission log"
                >
                  {terminalOutput.map((line, i) => (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-all ${
                        line.includes('ERROR') || line.includes('FAILED') ? 'text-synth-neonPink' :
                        line.includes('SUCCESS') || line.includes('DELIVERED') ? 'text-synth-neonGreen' :
                        line.startsWith('>') ? 'text-synth-neonOrange' :
                        'text-synth-textDim'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                  {submitStatus === 'submitting' && (
                    <div className="text-synth-neonGreen animate-flicker">&gt; PROCESSING...</div>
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