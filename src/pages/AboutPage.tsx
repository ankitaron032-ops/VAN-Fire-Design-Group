import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_VALUES, PageRoute, SITE_IMAGES } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#202124] text-white py-16 lg:py-24 border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              About VAN Fire Design Group
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Built on experience. Driven by purpose.
            </h1>
            <p className="mt-6 text-lg text-[#D1D5DB] leading-relaxed">
              VAN Fire Design Group was founded with a straightforward conviction: fire
              protection design deserves a thoughtful, technical, collaborative, and
              construction-focused approach.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Founder-Led Philosophy */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-6 space-y-5 text-base text-[#34383D] leading-relaxed">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                  Why fire protection design matters to us
                </h2>
                <p>
                  Fire protection systems sit at the intersection of human life safety,
                  property resilience, and complex building construction. When a system is
                  designed without practical field awareness, projects face delays,
                  avoidable change orders, and costly coordination conflicts.
                </p>
                <p>
                  We are establishing VAN Fire Design Group as a modern North American
                  consultancy dedicated to technical clarity. Rather than treating
                  drawings and hydraulic calculations as routine paperwork, we approach
                  every system as an engineered safeguard for the people who build,
                  operate, and occupy the facility.
                </p>
                <p>
                  As an emerging firm, we measure our success by the quality of our work,
                  the trust we earn with contractors and project partners, and our
                  commitment to creating an organization where dedicated designers and
                  engineers can build meaningful, long-term careers.
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 bg-[#F4F5F6] border border-[#202124]/10">
                    <h3 className="font-display text-sm font-bold text-[#202124]">
                      Field &amp; Designer Collaboration
                    </h3>
                    <p className="mt-1.5 text-xs text-[#34383D] leading-relaxed">
                      Aligning BIM coordination, hanger placement, and piping routes with
                      how contractors actually install on site.
                    </p>
                  </div>
                  <div className="p-5 bg-[#F4F5F6] border border-[#202124]/10">
                    <h3 className="font-display text-sm font-bold text-[#202124]">
                      Long-Term Partnerships
                    </h3>
                    <p className="mt-1.5 text-xs text-[#34383D] leading-relaxed">
                      Focused on responsiveness, accountability, and dependable technical
                      support from bid stage through closeout.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SmartImage
                  src={SITE_IMAGES.approachMechanical}
                  alt="Fire protection riser assembly and pressure gauges in a modern commercial mechanical room"
                  aspectClass="aspect-[4/3] lg:h-full"
                  containerClassName="border border-[#202124]/10"
                  fallbackLabel="VAN Fire Protection Engineering Standards"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-24 bg-[#F4F5F6] border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#202124]/10 p-8 sm:p-10">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Our Mission
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-[#202124] leading-snug mt-4">
                  “To deliver practical, high-quality fire protection design solutions that
                  safeguard people and property while supporting efficient, coordinated,
                  and successful construction.”
                </p>
              </div>

              <div className="bg-[#202124] text-white border border-[#34383D] p-8 sm:p-10">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Our Vision
                </p>
                <p className="font-display text-xl sm:text-2xl font-bold text-white leading-snug mt-4">
                  “To become a trusted North American fire protection design partner
                  recognized for technical excellence, integrity, innovation, and the
                  strength of our people.”
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                Our Values
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                The standards we hold ourselves to every day.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_VALUES.map((val) => (
                <div
                  key={val.code}
                  className="p-7 bg-[#F4F5F6] border border-[#202124]/10 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs text-[#C9252C] tabular-nums">
                      {val.code}
                    </span>
                    <h3 className="font-display text-xl font-extrabold tracking-wide text-[#202124] mt-3">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#34383D] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-10 border-t border-[#202124]/10 flex flex-wrap items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-xl font-bold text-[#202124]">
                  Interested in working together or joining our team?
                </h3>
                <p className="mt-1 text-sm text-[#34383D]">
                  Connect with VAN Fire Design Group for project inquiries or career opportunities.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/careers')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#202124] hover:bg-[#34383D] text-white text-xs font-display font-bold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Explore Careers
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
