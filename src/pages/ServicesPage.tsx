import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageRoute, SERVICES_DATA } from '../data/siteData';
import { ServiceIcon } from '../components/ServiceIcon';
import { Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#202124] text-white py-16 lg:py-24 border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Engineered fire protection design, built for construction clarity.
            </h1>
            <p className="mt-6 text-lg text-[#D1D5DB] leading-relaxed">
              From initial hydraulic analysis and 3D BIM coordination to fabrication-ready
              shop drawings and closeout documentation, VAN Fire Design Group supports
              projects across the United States and Canada.
            </p>
          </div>

          {/* Quick Jump Index */}
          <div className="mt-10 pt-8 border-t border-[#34383D]">
            <p className="font-mono text-xs text-[#858A90] uppercase tracking-wider mb-3">
              Jump to Service
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICES_DATA.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => scrollToService(svc.id)}
                  className="px-3 py-1.5 bg-[#34383D] hover:bg-[#C9252C] text-xs font-medium text-white whitespace-nowrap transition-colors cursor-pointer"
                >
                  {svc.number}. {svc.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#202124]/10">
          {SERVICES_DATA.map((service, index) => {
            const isAlt = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <article
                  id={service.id}
                  className={`scroll-mt-24 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${
                    isAlt ? 'bg-[#F4F5F6] -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8' : ''
                  }`}
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium text-[#C9252C] tabular-nums">
                        {service.number}
                      </span>
                      <span className="text-[#858A90]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono text-xs text-[#34383D]">
                        {service.standardsFocus}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5 mt-4">
                      <div className="w-11 h-11 bg-[#202124] text-white flex items-center justify-center shrink-0">
                        <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124]">
                        {service.title}
                      </h2>
                    </div>

                    <p className="mt-5 text-base text-[#34383D] leading-relaxed">
                      {service.fullDescription}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#C9252C] hover:text-[#202124] transition-colors cursor-pointer"
                      >
                        Request Support for {service.shortTitle}
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div
                      className={`p-7 sm:p-8 border border-[#202124]/10 ${
                        isAlt ? 'bg-white' : 'bg-[#F4F5F6]'
                      }`}
                    >
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#202124]">
                        Typical Technical Scope &amp; Deliverables
                      </h3>
                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-[#34383D]">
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
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#202124] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            NEED FIRE PROTECTION DESIGN SUPPORT?
          </h2>
          <p className="mt-4 text-lg text-[#D1D5DB]">
            Let’s discuss your project.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold tracking-wider uppercase cursor-pointer transition-colors"
            >
              Request a Project Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
