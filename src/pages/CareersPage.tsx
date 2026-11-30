import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  X,
} from 'lucide-react';
import {
  CAREERS_OPPORTUNITIES,
  CULTURE_PILLARS,
  CAREER_PATHWAY,
} from '../data/siteData';
import { Reveal } from '../components/Reveal';

interface CareersFormState {
  name: string;
  email: string;
  location: string;
  position: string;
  experienceYears: string;
  softwareExperience: string;
  message: string;
}

const INITIAL_FORM: CareersFormState = {
  name: '',
  email: '',
  location: '',
  position: '',
  experienceYears: '',
  softwareExperience: '',
  message: '',
};

const POSITIONS = [
  'Junior Fire Protection Designer',
  'Fire Protection Designer',
  'Senior Fire Protection Designer',
  'CAD / Revit BIM Technician',
  'Hydraulic Calculation Specialist',
  'Fire Protection Engineer',
  'General Expression of Interest',
];

export const CareersPage: React.FC = () => {
  const [form, setForm] = useState<CareersFormState>(INITIAL_FORM);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = () => {
    const el = document.getElementById('careers-application-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          resume: 'Resume file must be under 10 MB.',
        }));
        return;
      }
      setErrors((prev) => {
        const next = { ...prev };
        delete next.resume;
        return next;
      });
      setResumeFile(file);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) nextErrors.location = 'Current location is required.';
    if (!form.position.trim()) nextErrors.position = 'Please select a position of interest.';
    if (!form.experienceYears.trim())
      nextErrors.experienceYears = 'Please indicate your years of experience.';
    if (!resumeFile) nextErrors.resume = 'Please attach your resume (PDF or DOCX).';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setResumeFile(null);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#202124] text-white py-16 lg:py-24 border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Careers at VAN
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Your career. Our foundation.
            </h1>
            <p className="mt-6 text-lg text-[#D1D5DB] leading-relaxed">
              Join us in building a fire protection design company where technical
              excellence, collaboration, and people matter.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase cursor-pointer transition-colors"
              >
                Send Your Resume
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why VAN? */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Why VAN?
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] mt-3 leading-snug">
                  “Joining an established company means inheriting its processes. Joining
                  VAN means helping create them.”
                </h2>
                <p className="mt-5 text-base text-[#34383D] leading-relaxed">
                  We are intentionally transparent about where we stand: VAN Fire Design
                  Group is in its startup and foundation-building stage. For motivated
                  designers, CAD/BIM technicians, and hydraulic specialists—including
                  international talent—this is a rare opportunity to help shape a North
                  American practice from day one.
                </p>
              </div>

              <div className="lg:col-span-7 bg-[#F4F5F6] border border-[#202124]/10 p-7 sm:p-9">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#202124]">
                  Opportunities for Early Team Members
                </h3>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {CAREERS_OPPORTUNITIES.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#34383D] leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-[#C9252C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Culture Pillars */}
      <section className="py-16 lg:py-24 bg-[#F4F5F6] border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                Our Culture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                Six principles that guide how we work together.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CULTURE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="bg-white border border-[#202124]/10 p-7"
                >
                  <span className="font-mono text-xs text-[#C9252C] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#202124] mt-3">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#34383D] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Career Progression Pathway */}
      <section className="py-16 lg:py-24 bg-[#202124] text-white border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                Example Career-Development Pathway
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
                Clear room for long-term technical and leadership growth.
              </h2>
              <p className="mt-3 text-sm text-[#D1D5DB]">
                Note: The progression below is an example career-development pathway
                illustrating how responsibilities can evolve over time, not a guaranteed
                promotion schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {CAREER_PATHWAY.map((stage, idx) => (
                <div
                  key={stage.step}
                  className="relative bg-[#34383D]/50 border border-[#34383D] p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#C9252C] tabular-nums">
                        STEP {stage.step}
                      </span>
                      {idx < CAREER_PATHWAY.length - 1 && (
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#858A90] hidden lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="font-display text-sm font-bold text-white mt-3 leading-snug">
                      {stage.role}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs text-[#D1D5DB] leading-relaxed">
                    {stage.focus}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recruiting Application Form */}
      <section id="careers-application-form" className="scroll-mt-20 py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Apply or Express Interest
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
              Interested in building something from the ground up?
            </h2>
            <p className="mt-3 text-base text-[#34383D]">
              Submit your background, software experience, and resume below. We welcome
              applications from both North American and international fire protection
              talent.
            </p>
          </div>

          {submitted ? (
            <div
              role="status"
              className="p-8 bg-[#F4F5F6] border border-[#202124]/20 space-y-5"
            >
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="w-6 h-6 text-[#C9252C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#202124]">
                    Application Details Validated
                  </h3>
                  <p className="mt-1.5 text-sm text-[#34383D] leading-relaxed">
                    Thank you, <strong>{form.name}</strong>. Your application for{' '}
                    <strong>{form.position}</strong> ({resumeFile?.name}) passed all
                    validation checks.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#202124]/15 text-xs text-[#34383D] leading-relaxed">
                <strong className="text-[#202124]">Backend Integration Required:</strong>{' '}
                This site is currently running as a static frontend without a connected
                email service or applicant tracking endpoint. To transmit resumes and
                applications in production, connect this handler to a backend API route
                (e.g., <code className="font-mono">POST /api/careers</code> with
                multipart storage), Resend/SendGrid, or an ATS webhook.
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 bg-[#202124] text-white text-xs font-display font-bold uppercase tracking-wider hover:bg-[#34383D] transition-colors cursor-pointer"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F4F5F6] border border-[#202124]/15 p-6 sm:p-10 space-y-6"
            >
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="p-4 bg-white border border-[#C9252C] flex items-start gap-3 text-sm text-[#202124]"
                >
                  <AlertCircle className="w-5 h-5 text-[#C9252C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Please review the highlighted required fields below.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="career-name"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Name <span className="text-[#C9252C]">*</span>
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#C9252C]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-email"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Email <span className="text-[#C9252C]">*</span>
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#C9252C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-location"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Current Location <span className="text-[#C9252C]">*</span>
                  </label>
                  <input
                    id="career-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                    placeholder="City, Country"
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-xs text-[#C9252C]">{errors.location}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-position"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Position of Interest <span className="text-[#C9252C]">*</span>
                  </label>
                  <select
                    id="career-position"
                    required
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                  >
                    <option value="">Select a role</option>
                    {POSITIONS.map((pos) => (
                      <option key={pos} value={pos}>
                        {pos}
                      </option>
                    ))}
                  </select>
                  {errors.position && (
                    <p className="mt-1.5 text-xs text-[#C9252C]">{errors.position}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-years"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Years of Experience <span className="text-[#C9252C]">*</span>
                  </label>
                  <select
                    id="career-years"
                    required
                    value={form.experienceYears}
                    onChange={(e) =>
                      setForm({ ...form, experienceYears: e.target.value })
                    }
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1 years">0–1 years</option>
                    <option value="1-3 years">1–3 years</option>
                    <option value="3-5 years">3–5 years</option>
                    <option value="5-10 years">5–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                  {errors.experienceYears && (
                    <p className="mt-1.5 text-xs text-[#C9252C]">
                      {errors.experienceYears}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="career-software"
                    className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                  >
                    Software Experience
                  </label>
                  <input
                    id="career-software"
                    type="text"
                    value={form.softwareExperience}
                    onChange={(e) =>
                      setForm({ ...form, softwareExperience: e.target.value })
                    }
                    className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                    placeholder="e.g., AutoCAD, Revit, Navisworks, HydraCAD, SprinkCAD"
                  />
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <label
                  htmlFor="career-resume"
                  className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                >
                  Resume Upload <span className="text-[#C9252C]">*</span>
                </label>
                <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <label
                    htmlFor="career-resume"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#202124]/25 hover:border-[#202124] text-xs font-medium text-[#202124] cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
                    <span>{resumeFile ? 'Replace File' : 'Upload Resume (PDF, DOC, DOCX)'}</span>
                    <input
                      id="career-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {resumeFile && (
                    <div className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-[#202124]/15 text-xs text-[#202124]">
                      <FileText className="w-4 h-4 text-[#34383D]" aria-hidden="true" />
                      <span className="truncate max-w-[220px]">{resumeFile.name}</span>
                      <button
                        type="button"
                        onClick={() => setResumeFile(null)}
                        aria-label="Remove uploaded resume"
                        className="text-[#858A90] hover:text-[#C9252C] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
                {errors.resume && (
                  <p className="mt-1.5 text-xs text-[#C9252C]">{errors.resume}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="career-message"
                  className="block text-xs font-display font-bold uppercase tracking-wider text-[#202124]"
                >
                  Message
                </label>
                <textarea
                  id="career-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full px-3.5 py-2.5 bg-white border border-[#202124]/20 text-sm text-[#202124]"
                  placeholder="Share your fire protection background, project types worked on, or career goals."
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#34383D]">
                  Required fields marked with <span className="text-[#C9252C]">*</span>.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase cursor-pointer transition-colors"
                >
                  Send Your Resume
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
