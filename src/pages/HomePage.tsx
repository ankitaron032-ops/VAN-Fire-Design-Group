import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PageRoute,
  SITE_IMAGES,
  SERVICES_DATA,
  INDUSTRIES_DATA,
  DESIGN_PHILOSOPHY,
  WHY_VAN_PILLARS,
} from '../data/siteData';
import { SmartImage } from '../components/SmartImage';
import { ServiceIcon } from '../components/ServiceIcon';
import { NorthAmericaMap } from '../components/NorthAmericaMap';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const TRUST_STRIP = [
  {
    code: '01',
    label: 'US & CANADA',
    detail: 'Cross-border code & jurisdictional familiarity',
  },
  {
    code: '02',
    label: 'FIRE PROTECTION DESIGN',
    detail: 'Sprinkler, hydraulic, pump, standpipe & underground',
  },
  {
    code: '03',
    label: 'BIM & COORDINATION',
    detail: '3D Revit modeling & Navisworks clash resolution',
  },
  {
    code: '04',
    label: 'CONSTRUCTION-FOCUSED SOLUTIONS',
    detail: 'Fabrication-ready clarity built for field execution',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#202124] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs font-mono tracking-wider uppercase text-[#D1D5DB]">
                <span className="h-[2px] w-6 bg-[#C9252C]" aria-hidden="true" />
                <span>Protection · Precision · Purpose</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.05] text-white mt-5">
                FIRE PROTECTION DESIGN.
                <br />
                <span className="text-[#F4F5F6]">ENGINEERED FOR SAFETY.</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#E5E7EB] leading-relaxed max-w-xl">
                Thoughtful fire protection design for the buildings, facilities, and
                infrastructure that keep our communities moving.
              </p>

              <p className="mt-3 text-sm sm:text-base text-[#D1D5DB] leading-relaxed max-w-xl">
                Serving projects across the United States and Canada with practical,
                coordinated, and code-conscious fire protection design solutions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Request a Project Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/30 hover:border-white hover:bg-white/5 text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Explore Our Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <SmartImage
                src={SITE_IMAGES.heroFacility}
                alt="Modern industrial manufacturing facility with exposed steel roof trusses and precision red overhead fire sprinkler piping"
                priority
                containerClassName="w-full min-h-[280px] sm:min-h-[380px] lg:h-full border border-[#34383D]"
                className="w-full h-full object-cover"
                fallbackLabel="Industrial Fire Protection Engineering"
              />
            </div>
          </div>
        </div>

        {/* HERO TRUST STRIP */}
        <div className="border-t border-[#34383D] bg-[#18191B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#34383D]">
              {TRUST_STRIP.map((item) => (
                <div key={item.code} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#C9252C] tabular-nums">
                      {item.code}
                    </span>
                    <span className="font-display text-xs font-bold tracking-wider text-white uppercase">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#D1D5DB] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: OUR APPROACH */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <SmartImage
                  src={SITE_IMAGES.approachMechanical}
                  alt="Modern commercial fire pump room and precision red fire protection risers with OS&Y control valves"
                  aspectClass="aspect-[4/3] lg:h-full"
                  containerClassName="border border-[#202124]/10"
                  fallbackLabel="Mechanical & Fire Pump Riser Engineering"
                />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Our Approach
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  Protection begins with thoughtful design.
                </h2>
                <div className="mt-6 space-y-4 text-base text-[#34383D] leading-relaxed">
                  <p>
                    Fire protection systems are more than a code requirement. They are an
                    essential part of protecting people, property, operations, and the
                    future of every building.
                  </p>
                  <p>
                    At VAN Fire Design Group, we believe effective design combines
                    technical knowledge, attention to detail, collaboration, and a
                    practical understanding of how buildings are constructed.
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-[#202124]/10 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#202124] hover:text-[#C9252C] transition-colors cursor-pointer"
                  >
                    Read About Our Vision &amp; Values
                    <ArrowRight className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION: SERVICES */}
      <section className="py-20 lg:py-24 bg-[#F4F5F6] border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Core Services
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  Comprehensive fire protection design across every project phase.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#202124] hover:bg-[#34383D] text-white text-xs font-display font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                All 9 Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="group bg-white border border-[#202124]/10 hover:border-[#202124]/30 p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#202124]/10">
                    <span className="font-mono text-xs font-medium text-[#858A90] tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-9 h-9 bg-[#F4F5F6] text-[#202124] group-hover:bg-[#C9252C] group-hover:text-white flex items-center justify-center transition-colors">
                      <ServiceIcon iconKey={service.iconKey} className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#202124] mt-5">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#34383D] leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#202124]/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services', service.id)}
                    className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#202124] group-hover:text-[#C9252C] transition-colors cursor-pointer"
                  >
                    Service Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: INDUSTRIES */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Markets We Serve
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  Designing for diverse environments.
                </h2>
                <p className="mt-3 text-base text-[#34383D]">
                  Our technical design capabilities are structured to support complex
                  building types across commercial, mission-critical, and industrial sectors.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/industries')}
                className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#202124] hover:text-[#C9252C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Explore All Industries
                <ArrowRight className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Featured 4 Image-Led Market Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES_DATA.slice(0, 4).map((industry) => (
              <div
                key={industry.id}
                className="group bg-[#F4F5F6] border border-[#202124]/10 overflow-hidden flex flex-col"
              >
                <SmartImage
                  src={industry.image}
                  alt={industry.imageAlt}
                  aspectClass="aspect-[16/10]"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  fallbackLabel={industry.title}
                />
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <p className="font-mono text-xs text-[#858A90]">
                      {industry.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#202124] mt-1.5">
                      {industry.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#34383D] leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#202124]/10">
                    <button
                      type="button"
                      onClick={() => onNavigate('/industries', industry.id)}
                      className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#202124] hover:text-[#C9252C] transition-colors cursor-pointer"
                    >
                      Sector Considerations
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Remaining 4 Sectors in Clean Architectural Row */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_DATA.slice(4).map((industry) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => onNavigate('/industries', industry.id)}
                className="text-left p-6 bg-[#F4F5F6] hover:bg-[#202124] text-[#202124] hover:text-white border border-[#202124]/10 transition-colors group cursor-pointer"
              >
                <p className="font-mono text-xs text-[#858A90] group-hover:text-[#D1D5DB]">
                  Sector Capability
                </p>
                <h3 className="font-display text-lg font-bold mt-2">
                  {industry.title}
                </h3>
                <p className="mt-2 text-xs text-[#34383D] group-hover:text-[#D1D5DB] leading-relaxed">
                  {industry.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: OUR DESIGN PHILOSOPHY */}
      <section className="py-20 lg:py-24 bg-[#202124] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                Our Design Philosophy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
                Four principles behind every drawing and calculation.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#34383D]">
              {DESIGN_PHILOSOPHY.map((item) => (
                <div
                  key={item.number}
                  className="p-7 sm:p-8 border-r border-b border-[#34383D] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-medium text-[#C9252C] tabular-nums">
                        {item.number}
                      </span>
                      <span className="h-[1px] w-8 bg-[#34383D]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-wide text-white mt-6">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#D1D5DB] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION: WHY VAN */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Why VAN
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  A better approach to fire protection design.
                </h2>
                <p className="mt-4 text-base text-[#34383D] leading-relaxed">
                  We partner with contractors, engineers, and developers who value
                  precision, constructability, and straightforward communication from
                  concept through closeout.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {WHY_VAN_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="pb-6 border-b border-[#202124]/10 flex items-start gap-3.5"
                  >
                    <span className="w-6 h-6 bg-[#F4F5F6] text-[#C9252C] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#202124]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#34383D] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION: NORTH AMERICAN REACH */}
      <section className="py-20 lg:py-24 bg-[#F4F5F6] border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  North American Reach
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  One design partner. Two countries.
                </h2>
                <p className="mt-5 text-base text-[#34383D] leading-relaxed">
                  VAN Fire Design Group is focused on supporting projects throughout the
                  United States and Canada. Our approach recognizes the importance of
                  applicable local codes, standards, project requirements, and
                  jurisdictional approvals.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 pt-6 border-t border-[#202124]/10">
                  <div>
                    <p className="font-display text-sm font-bold text-[#202124]">
                      United States
                    </p>
                    <p className="mt-1 text-xs text-[#34383D]">
                      IBC, IFC, NFPA standards &amp; state/local amendments
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#202124]">
                      Canada
                    </p>
                    <p className="mt-1 text-xs text-[#34383D]">
                      NBC, NFC, provincial building codes &amp; NFPA standards
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <NorthAmericaMap />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION: CAREERS */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F4F5F6] border border-[#202124]/10 p-8 sm:p-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
                  Careers at VAN
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#202124] mt-3">
                  Build something meaningful with us.
                </h2>
                <p className="mt-4 text-base text-[#34383D] leading-relaxed max-w-2xl">
                  We are building a company where talented professionals can grow,
                  contribute, challenge conventional thinking, and help shape the future
                  of fire protection design.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/careers')}
                  className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#202124] hover:bg-[#34383D] text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Explore Careers
                  <ArrowRight className="w-4 h-4 text-[#C9252C]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 lg:py-24 bg-[#202124] text-white cad-grid-bg-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Start a Conversation
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Let’s make your next project safer.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#D1D5DB] max-w-2xl mx-auto leading-relaxed">
              Whether you are planning a new facility, coordinating a complex project, or
              seeking fire protection design support, let’s start the conversation.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-7 py-4 border border-white/30 hover:border-white hover:bg-white/5 text-white text-xs font-display font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Contact VAN
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
