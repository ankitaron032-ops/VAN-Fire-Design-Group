import React, { useState } from 'react';
import {
  ArrowRight,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  X,
  ShieldCheck,
  Info,
} from 'lucide-react';
import {
  INDUSTRY_OPTIONS,
  PROJECT_TYPES,
  QUOTE_SERVICES_OPTIONS,
} from '../data/siteData';

interface ProjectInquiryState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  projectName: string;
  projectLocation: string;
  country: string;
  projectType: string;
  industry: string;
  buildingSize: string;
  projectStage: string;
  requiredServices: string[];
  targetSchedule: string;
  message: string;
}

const INITIAL_INQUIRY: ProjectInquiryState = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  projectName: '',
  projectLocation: '',
  country: 'United States',
  projectType: '',
  industry: '',
  buildingSize: '',
  projectStage: '',
  requiredServices: [],
  targetSchedule: '',
  message: '',
};

const PROJECT_STAGES = [
  'Concept / Pre-Design',
  'Bid / Tender Stage',
  'Design Development',
  'Construction Documents',
  'Under Construction / Shop Drawings',
  'Closeout / As-Builts',
];

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ProjectInquiryState>(INITIAL_INQUIRY);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (svc: string) => {
    setForm((prev) => {
      const exists = prev.requiredServices.includes(svc);
      const next = exists
        ? prev.requiredServices.filter((s) => s !== svc)
        : [...prev.requiredServices, svc];
      return { ...prev, requiredServices: next };
    });
    if (errors.requiredServices) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.requiredServices;
        return next;
      });
    }
  };

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    const oversized = selected.find((f) => f.size > 25 * 1024 * 1024);
    if (oversized) {
      setErrors((prev) => ({
        ...prev,
        files: `"${oversized.name}" exceeds the 25 MB per-file staging limit.`,
      }));
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.files;
      return next;
    });
    setFiles((prev) => [...prev, ...selected]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.company.trim()) nextErrors.company = 'Company or organization is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[0-9+\-().\s]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid telephone number.';
    }
    if (!form.projectLocation.trim())
      nextErrors.projectLocation = 'Project city/state or province is required.';
    if (!form.projectType) nextErrors.projectType = 'Please select a project type.';
    if (form.requiredServices.length === 0)
      nextErrors.requiredServices = 'Select at least one required service.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(INITIAL_INQUIRY);
    setFiles([]);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#202124] text-white py-16 lg:py-20 border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Contact &amp; Request a Quote
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Let’s talk about your project.
            </h1>
            <p className="mt-5 text-lg text-[#D1D5DB] leading-relaxed">
              Tell us a little about your project and the fire protection design support
              you need. Our team will review your inquiry and follow up.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Sidebar Context */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-7 bg-[#F4F5F6] border border-[#202124]/10 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#202124]">
                  Direct Contact Details
                </h2>
                <div className="space-y-4 text-sm text-[#34383D]">
                  <div>
                    <p className="font-mono text-xs uppercase text-[#858A90]">Email</p>
                    <a
                      href="mailto:info@vanfiredesigngroup.com"
                      className="font-mono text-xs text-[#202124] hover:text-[#C9252C] transition-colors mt-1 inline-block"
                    >
                      info@vanfiredesigngroup.com
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase text-[#858A90]">Phone</p>
                    <a
                      href="tel:+19862263680"
                      className="font-mono text-xs text-[#202124] hover:text-[#C9252C] transition-colors mt-1 inline-block tabular-nums"
                    >
                      986-226-3680
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase text-[#858A90]">
                      Service Coverage
                    </p>
                    <p className="text-sm text-[#202124] font-medium mt-1">
                      United States &amp; Canada
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-7 bg-[#202124] text-white space-y-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-[#C9252C]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider">
                    Confidential Drawing Handling
                  </h3>
                </div>
                <p className="text-xs text-[#D1D5DB] leading-relaxed">
                  Architectural plans, specifications, and water flow test reports shared
                  during estimating are treated as confidential project materials and used
                  solely to evaluate scope and prepare a design proposal.
                </p>
              </div>

              <div className="p-6 border border-[#202124]/15 bg-white space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#202124]">
                  <Info className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
                  <span>Helpful Details to Include</span>
                </div>
                <ul className="text-xs text-[#34383D] space-y-1.5 leading-relaxed">
                  <li>· Occupancy / hazard classification or rack heights</li>
                  <li>· Available water flow test data or pump expectations</li>
                  <li>· Required CAD/Revit deliverables &amp; BIM LOD target</li>
                  <li>· Submittal or bid due dates</li>
                </ul>
              </div>
            </aside>

            {/* Right Form Area */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div
                  role="status"
                  className="p-8 sm:p-10 bg-[#F4F5F6] border border-[#202124]/20 space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className="w-7 h-7 text-[#C9252C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#202124]">
                        Project Inquiry Prepared &amp; Validated
                      </h2>
                      <p className="mt-2 text-sm text-[#34383D] leading-relaxed">
                        Thank you, <strong>{form.fullName}</strong> ({form.company}). Your
                        project inquiry details have been validated successfully.
                      </p>
                    </div>
                  </div>

                  {/* Clean summary of submitted data */}
                  <div className="bg-white border border-[#202124]/10 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[#858A90] block">Project</span>
                      <span className="font-semibold text-[#202124]">
                        {form.projectName || 'Unspecified'} · {form.projectLocation} (
                        {form.country})
                      </span>
                    </div>
                    <div>
                      <span className="text-[#858A90] block">Type &amp; Industry</span>
                      <span className="font-semibold text-[#202124]">
                        {form.projectType}
                        {form.industry ? ` · ${form.industry}` : ''}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[#858A90] block">Required Services</span>
                      <span className="font-semibold text-[#202124]">
                        {form.requiredServices.join(', ')}
                      </span>
                    </div>
                    {files.length > 0 && (
                      <div className="sm:col-span-2">
                        <span className="text-[#858A90] block">Attached Documents</span>
                        <span className="font-semibold text-[#202124]">
                          {files.map((f) => f.name).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Transparent Backend Integration Note */}
                  <div className="p-5 bg-white border border-[#C9252C]/40 text-xs text-[#34383D] leading-relaxed space-y-2">
                    <p className="font-display font-bold text-[#202124] uppercase tracking-wider">
                      Production Endpoint Connection Required
                    </p>
                    <p>
                      No backend email server or form provider is configured in this
                      preview environment, so no message was transmitted externally. To
                      enable live submissions in production, connect this form’s{' '}
                      <code className="font-mono text-[#202124]">handleSubmit</code>{' '}
                      handler to one of the following:
                    </p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        A server-side API route (e.g.{' '}
                        <code className="font-mono">POST /api/inquiries</code>) sending
                        notifications via Resend, Postmark, or SMTP and storing file
                        uploads in cloud object storage.
                      </li>
                      <li>
                        A managed form backend (such as Formspree, Basin, or HubSpot Forms)
                        configured via environment variables.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 bg-[#202124] hover:bg-[#34383D] text-white text-xs font-display font-bold uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      Start Another Project Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-[#F4F5F6] border border-[#202124]/15 p-6 sm:p-10 space-y-7"
                >
                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="p-4 bg-white border border-[#C9252C] flex items-start gap-3 text-sm text-[#202124]"
                    >
                      <AlertCircle
                        className="w-5 h-5 text-[#C9252C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the required fields highlighted below before
                        submitting.
                      </span>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#202124] pb-3 border-b border-[#202124]/10">
                      01. Contact Information
                    </h2>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Full Name <span className="text-[#C9252C]">*</span>
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="Full name"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-company"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Company <span className="text-[#C9252C]">*</span>
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          required
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="Contractor, firm, or organization"
                        />
                        {errors.company && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">{errors.company}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Email Address <span className="text-[#C9252C]">*</span>
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="name@company.com"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="(555) 000-0000"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">{errors.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Project Parameters */}
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#202124] pb-3 border-b border-[#202124]/10">
                      02. Project Parameters
                    </h2>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-project-name"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Project Name
                        </label>
                        <input
                          id="quote-project-name"
                          type="text"
                          value={form.projectName}
                          onChange={(e) =>
                            setForm({ ...form, projectName: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="Project title or reference"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-location"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Project Location <span className="text-[#C9252C]">*</span>
                        </label>
                        <input
                          id="quote-location"
                          type="text"
                          required
                          value={form.projectLocation}
                          onChange={(e) =>
                            setForm({ ...form, projectLocation: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="City, State / Province"
                        />
                        {errors.projectLocation && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">
                            {errors.projectLocation}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-country"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Country
                        </label>
                        <select
                          id="quote-country"
                          value={form.country}
                          onChange={(e) => setForm({ ...form, country: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                        >
                          <option value="United States">United States</option>
                          <option value="Canada">Canada</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-type"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Project Type <span className="text-[#C9252C]">*</span>
                        </label>
                        <select
                          id="quote-type"
                          required
                          value={form.projectType}
                          onChange={(e) =>
                            setForm({ ...form, projectType: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                        >
                          <option value="">Select project type</option>
                          {PROJECT_TYPES.map((pt) => (
                            <option key={pt} value={pt}>
                              {pt}
                            </option>
                          ))}
                        </select>
                        {errors.projectType && (
                          <p className="mt-1.5 text-xs text-[#C9252C]">
                            {errors.projectType}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-industry"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Industry
                        </label>
                        <select
                          id="quote-industry"
                          value={form.industry}
                          onChange={(e) => setForm({ ...form, industry: e.target.value })}
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                        >
                          <option value="">Select industry sector</option>
                          {INDUSTRY_OPTIONS.map((ind) => (
                            <option key={ind} value={ind}>
                              {ind}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-size"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Approximate Building Size
                        </label>
                        <input
                          id="quote-size"
                          type="text"
                          value={form.buildingSize}
                          onChange={(e) =>
                            setForm({ ...form, buildingSize: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="e.g., 125,000 sq ft / 11,600 m²"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quote-stage"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Project Stage
                        </label>
                        <select
                          id="quote-stage"
                          value={form.projectStage}
                          onChange={(e) =>
                            setForm({ ...form, projectStage: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                        >
                          <option value="">Select current stage</option>
                          {PROJECT_STAGES.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-schedule"
                          className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                        >
                          Target Schedule
                        </label>
                        <input
                          id="quote-schedule"
                          type="text"
                          value={form.targetSchedule}
                          onChange={(e) =>
                            setForm({ ...form, targetSchedule: e.target.value })
                          }
                          className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                          placeholder="e.g., Submittal due in 3 weeks"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Required Services Multi-select */}
                  <div>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#202124] pb-3 border-b border-[#202124]/10">
                      03. Required Services <span className="text-[#C9252C]">*</span>
                    </h2>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {QUOTE_SERVICES_OPTIONS.map((svc) => {
                        const checked = form.requiredServices.includes(svc);
                        return (
                          <label
                            key={svc}
                            className={`flex items-center gap-2.5 px-3.5 py-2.5 border text-xs font-medium cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#202124] text-white border-[#202124]'
                                : 'bg-white text-[#202124] border-[#202124]/20 hover:border-[#202124]/50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(svc)}
                              className="sr-only"
                            />
                            <span
                              className={`w-3.5 h-3.5 border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#C9252C] border-[#C9252C]'
                                  : 'border-[#858A90]'
                              }`}
                              aria-hidden="true"
                            >
                              {checked && (
                                <span className="w-1.5 h-1.5 bg-white block" />
                              )}
                            </span>
                            <span>{svc}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.requiredServices && (
                      <p className="mt-2 text-xs text-[#C9252C]">
                        {errors.requiredServices}
                      </p>
                    )}
                  </div>

                  {/* Message & Drawings Upload */}
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="quote-message"
                        className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                      >
                        Project Scope &amp; Message
                      </label>
                      <textarea
                        id="quote-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                        placeholder="Describe system types, building characteristics, BIM requirements, or specific scope questions."
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-files"
                        className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                      >
                        Upload Drawings or Documents (Optional)
                      </label>
                      <div className="mt-2">
                        <label
                          htmlFor="quote-files"
                          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#202124]/25 hover:border-[#202124] text-xs font-medium text-[#202124] cursor-pointer transition-colors"
                        >
                          <Upload className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
                          <span>Attach PDF, DWG, RVT, or Specification Files</span>
                          <input
                            id="quote-files"
                            type="file"
                            multiple
                            accept=".pdf,.dwg,.dxf,.rvt,.nwd,.doc,.docx,.xlsx,.zip"
                            onChange={handleFilesChange}
                            className="sr-only"
                          />
                        </label>
                      </div>
                      {errors.files && (
                        <p className="mt-1.5 text-xs text-[#C9252C]">{errors.files}</p>
                      )}

                      {files.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {files.map((file, idx) => (
                            <li
                              key={`${file.name}-${idx}`}
                              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#202124]/15 text-xs text-[#202124]"
                            >
                              <FileText
                                className="w-3.5 h-3.5 text-[#34383D]"
                                aria-hidden="true"
                              />
                              <span className="truncate max-w-[200px]">{file.name}</span>
                              <button
                                type="button"
                                onClick={() => removeFile(idx)}
                                aria-label={`Remove ${file.name}`}
                                className="text-[#858A90] hover:text-[#C9252C] cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#202124]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#34383D]">
                      Required fields marked with <span className="text-[#C9252C]">*</span>.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase cursor-pointer transition-colors"
                    >
                      Submit Project Inquiry
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
