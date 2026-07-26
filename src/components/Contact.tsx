import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2, Copy, Sparkles, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight"
          >
            Let's Build Something Meaningful
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-gray-600"
          >
            Open for Data Analyst, Business Intelligence, or AI Engineering opportunities. Reach out directly or send a message below.
          </motion.p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Direct Email Card with One-click Copy */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-gray-200/90 space-y-4 hover:border-orange-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-orange-50 text-[#F97316]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Direct Email</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-base font-bold text-gray-900 hover:text-[#F97316] transition-colors break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl text-gray-500 hover:text-[#F97316] hover:bg-orange-50 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>

              {copied && (
                <div className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">
                  Copied to clipboard!
                </div>
              )}
            </div>

            {/* Social Channels */}
            <div className="p-6 rounded-3xl bg-[#FAFAFA] border border-gray-200/90 space-y-4">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Professional Links</span>

              <div className="grid grid-cols-1 gap-2.5">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-[#F97316] hover:bg-orange-50/50 transition-all text-xs font-bold text-gray-900 group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#F97316]" />
                    <span>LinkedIn Profile</span>
                  </div>
                  <span className="text-gray-400 text-[11px] group-hover:text-[#F97316] font-medium">taryn-p-6a30aa280 →</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200/80 hover:border-[#F97316] hover:bg-orange-50/50 transition-all text-xs font-bold text-gray-900 group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-[#F97316]" />
                    <span>GitHub Profile</span>
                  </div>
                  <span className="text-gray-400 text-[11px] group-hover:text-[#F97316] font-medium">Tarynjenifer →</span>
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-3xl bg-[#FAFAFA] border border-gray-200/90 flex items-center gap-3.5">
              <div className="p-2.5 rounded-2xl bg-orange-50 text-[#F97316]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Based In</span>
                <span className="text-sm font-bold text-gray-900">{PERSONAL_INFO.location}</span>
              </div>
            </div>

          </motion.div>

          {/* Right Side Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-[#FAFAFA] rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-xs"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900">Message Sent!</h3>
                <p className="text-sm text-gray-600 max-w-sm mx-auto">
                  Thank you for reaching out, Recruiter! Taryn will respond to your inquiry shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider pb-2 border-b border-gray-200">
                  <MessageSquare className="w-4 h-4 text-[#F97316]" />
                  <span>Send a Quick Message</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-[#F97316] focus:outline-none text-xs sm:text-sm font-medium transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 block">Your Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="s.jenkins@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-[#F97316] focus:outline-none text-xs sm:text-sm font-medium transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 block">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Data Analyst Role Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-[#F97316] focus:outline-none text-xs sm:text-sm font-medium transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 block">Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Hi Taryn, I reviewed your portfolio and would like to discuss..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 focus:border-[#F97316] focus:outline-none text-xs sm:text-sm font-medium transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.99] transition-all shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Taryn</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
