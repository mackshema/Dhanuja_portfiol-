import React, { useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };
  return (
    <footer id="contact" className="bg-white">
      {/* Closing Mint & Sky CTA Band */}
      <div className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-br from-[#ECFDF5] via-[#F4FBF7] to-[#EFF6FF] py-16 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-orb absolute -top-16 left-10 h-56 w-56 rounded-full bg-[#00F0A0]/15 blur-3xl" />
          <div className="animate-orb-reverse absolute -bottom-16 right-10 h-60 w-60 rounded-full bg-[#38BDF8]/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-[#00F0A0]/45 via-[#38BDF8]/35 to-[#6366F1]/40 p-[1.5px] shadow-[0_12px_34px_rgba(14,165,233,0.08)]">
            <div className="rounded-[22px] bg-white p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4B5563]">
                  Focused on Voice AI Engineering and Forward Deployed Engineering roles across Bangalore, Chennai, and Pune — ready to ship impactful AI systems from day one.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className="text-sm font-medium text-[#111827]">
                    Email:{' '}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-semibold text-[#059669] underline decoration-[#059669]/40 underline-offset-4 hover:text-[#047857]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D1FAE5] bg-[#EEFDF4] px-3 py-1 text-xs font-semibold text-[#065F46] transition-colors hover:bg-[#D1FAE5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="btn-interactive btn-sheen inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111827] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1F2937]"
                >
                  <Mail className="btn-icon-shift h-4 w-4 text-[#00F0A0]" />
                  <span>Email Me</span>
                </a>

                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] hover:border-[#0A66C2]/50 hover:bg-[#F0F9FF]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] hover:border-[#6366F1]/40 hover:bg-[#EEF2FF]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#111827]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={SITE_CONFIG.resumeUrl}
                  download={SITE_CONFIG.resumeFilename}
                  className="btn-interactive btn-sheen inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#059669]/25 bg-gradient-to-r from-[#00F0A0] to-[#34D399] px-6 py-2.5 text-sm font-semibold text-[#0F172A] hover:brightness-105"
                >
                  <Download className="btn-icon-shift h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-8 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.</p>
        <p>{SITE_CONFIG.headline}</p>
      </div>
    </footer>
  );
};

export default ContactSection;
