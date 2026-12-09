import React, { useState } from 'react';
import { ExternalLink, FileCheck2, FileText } from 'lucide-react';
import { CERTIFICATIONS, CertCategory, EXPERIENCES } from '../data/portfolioData';

const CERT_FILTERS: { id: 'all' | CertCategory; label: string }[] = [
  { id: 'all', label: 'All (9)' },
  { id: 'ai-llm', label: 'AI & LLMs (3)' },
  { id: 'cloud-dev', label: 'Cloud & Engineering (3)' },
  { id: 'security-data', label: 'Security & Data (3)' },
];

interface CertificationsSectionProps {
  onOpenCertificate: (title: string, issuer: string, url: string, type: 'image' | 'pdf') => void;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({ onOpenCertificate }) => {
  const [certFilter, setCertFilter] = useState<'all' | CertCategory>('all');

  const uploadedInternshipCerts = EXPERIENCES.filter(
    (exp) => Boolean(exp.certificateUrl && exp.certificateType)
  );
  const filteredCerts =
    certFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === certFilter);

  return (
    <section
      id="certifications"
      className="reveal-section border-b border-[#E5E7EB] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.015em] text-[#111827] sm:text-4xl">
            Certifications &amp; Credentials
          </h2>
          <p className="mt-3 text-base text-[#4B5563]">
            Verified internship completion documents and technical credentials across AI agents, LLMs, cloud, cybersecurity, and software engineering.
          </p>
        </div>

        {/* Uploaded Internship Certificates */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold tracking-wider text-[#059669] uppercase">
            Internship Completion Certificates (Verified)
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {uploadedInternshipCerts.map((exp) => (
              <div
                key={exp.id}
                className="card-interactive flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.03)]"
              >
                <div>
                  {exp.certificateType === 'image' && exp.certificateUrl ? (
                    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
                      <img
                        src={exp.certificateUrl}
                        alt={`${exp.company} completion certificate`}
                        loading="lazy"
                        className="h-36 w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex h-36 flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-white px-4 text-center">
                      <FileCheck2 className="h-8 w-8 text-[#059669]" strokeWidth={1.75} />
                      <span className="mt-2 text-xs font-semibold text-[#111827]">
                        PDF Certificate Available
                      </span>
                      <span className="mt-0.5 text-[11px] text-[#6B7280]">{exp.duration}</span>
                    </div>
                  )}

                  <h4 className="mt-4 font-display text-base font-bold text-[#111827]">
                    {exp.role} Certificate
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-[#059669]">{exp.company}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenCertificate(
                      `${exp.role} — Completion Certificate`,
                      exp.company,
                      exp.certificateUrl!,
                      exp.certificateType!
                    )
                  }
                  className="btn-interactive mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1F2937]"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="btn-icon-shift h-3.5 w-3.5 text-[#00F0A0]" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Certifications Gallery */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h3 className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
              Technical &amp; Course Certifications
            </h3>

            <div role="tablist" aria-label="Filter certifications" className="flex flex-wrap gap-2">
              {CERT_FILTERS.map((tab) => {
                const isSelected = certFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCertFilter(tab.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isSelected
                        ? 'bg-[#111827] text-white shadow-xs'
                        : 'border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5563] hover:border-[#059669]/40 hover:bg-[#EEFDF4] hover:text-[#065F46]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert, idx) => (
              <div
                key={cert.id}
                style={{ '--stagger': idx } as React.CSSProperties}
                className="stagger-item card-interactive flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_6px_rgba(15,23,42,0.03)]"
              >
                <div>
                  {cert.assetType === 'image' ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCertificate(cert.name, cert.issuer, cert.assetUrl, cert.assetType)
                      }
                      aria-label={`Preview ${cert.name} certificate`}
                      className="group block w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F7F8FA]"
                    >
                      <img
                        src={cert.assetUrl}
                        alt={cert.name}
                        loading="lazy"
                        className="h-36 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCertificate(cert.name, cert.issuer, cert.assetUrl, cert.assetType)
                      }
                      aria-label={`Open ${cert.name} PDF certificate`}
                      className="group flex h-36 w-full flex-col items-center justify-center rounded-xl border border-[#BAE6FD]/70 bg-gradient-to-br from-[#F4FBF7] to-[#F0F9FF] px-4 text-center transition-colors hover:border-[#0EA5E9]/50 hover:from-[#ECFDF5] hover:to-[#E0F2FE]"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0284C7] shadow-sm transition-transform duration-200 group-hover:scale-105">
                        <FileText className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <span className="mt-2.5 text-xs font-semibold text-[#111827]">
                        Verified PDF Credential
                      </span>
                      {cert.detail && (
                        <span className="mt-0.5 text-[11px] font-medium text-[#0369A1]">
                          {cert.detail}
                        </span>
                      )}
                    </button>
                  )}

                  <h4 className="mt-4 font-display text-base font-bold text-[#111827]">
                    {cert.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-semibold text-[#059669]">{cert.issuer}</p>
                  {cert.assetType === 'image' && cert.detail && (
                    <p className="mt-1 text-xs text-[#6B7280]">{cert.detail}</p>
                  )}
                </div>

                <div className="mt-4 border-t border-[#E5E7EB] pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCertificate(cert.name, cert.issuer, cert.assetUrl, cert.assetType)
                    }
                    className="btn-interactive btn-sheen inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full bg-[#111827] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1F2937]"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="btn-icon-shift h-3.5 w-3.5 text-[#00F0A0]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
