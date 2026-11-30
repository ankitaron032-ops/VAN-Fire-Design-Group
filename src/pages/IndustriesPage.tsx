import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { INDUSTRIES_DATA, PageRoute } from '../data/siteData';
import { SmartImage } from '../components/SmartImage';
import { Reveal } from '../components/Reveal';

interface IndustriesPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate }) => {
  const photoIndustries = INDUSTRIES_DATA.filter((item) => Boolean(item.image));
  const additionalIndustries = INDUSTRIES_DATA.filter((item) => !item.image);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#202124] text-white py-16 lg:py-24 border-b border-[#34383D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#C9252C] font-medium">
              Industries We Serve
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-3">
              Technical capability across demanding building environments.
            </h1>
            <p className="mt-6 text-lg text-[#D1D5DB] leading-relaxed">
              Every facility type introduces distinct occupancy hazards, architectural
              constraints, and coordination challenges. Below are the North American
              sectors our design workflows are built to support.
            </p>
          </div>
        </div>
      </section>

      {/* Photo-Led Industry Split Sections */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {photoIndustries.map((industry, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <Reveal key={industry.id}>
                <article
                  id={industry.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch border border-[#202124]/15 bg-white overflow-hidden"
                >
                  <div
                    className={`lg:col-span-6 flex min-h-[260px] lg:min-h-[380px] ${
                      imageFirst
                        ? 'lg:order-1 lg:border-r border-b lg:border-b-0 border-[#202124]/10'
                        : 'lg:order-2 lg:border-l border-b lg:border-b-0 border-[#202124]/10'
                    }`}
                  >
                    <SmartImage
                      src={industry.image}
                      alt={industry.imageAlt}
                      aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-center"
                      fallbackLabel={industry.title}
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 p-8 sm:p-10 bg-white flex flex-col justify-between ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs font-mono text-[#858A90]">
                        <span className="text-[#C9252C] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{industry.subtitle}</span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] mt-3">
                        {industry.title}
                      </h2>

                      <p className="mt-4 text-base text-[#34383D] leading-relaxed">
                        {industry.description}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#202124]/10">
                        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#202124]">
                          Key Design Considerations
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {industry.considerations.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2.5 text-sm text-[#34383D]"
                            >
                              <Check
                                className="w-4 h-4 text-[#C9252C] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#202124]/10">
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#202124] hover:text-[#C9252C] transition-colors cursor-pointer"
                      >
                        Discuss a {industry.title} Project
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Additional Sectors Grid */}
          {additionalIndustries.length > 0 && (
            <Reveal>
              <div className="pt-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {additionalIndustries.map((industry, offset) => {
                  const num = photoIndustries.length + offset + 1;
                  return (
                    <article
                      key={industry.id}
                      id={industry.id}
                      className="scroll-mt-24 border border-[#202124]/15 bg-[#F4F5F6] p-8 sm:p-10 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 text-xs font-mono text-[#858A90]">
                          <span className="text-[#C9252C] tabular-nums">
                            0{num}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{industry.subtitle}</span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#202124] mt-3">
                          {industry.title}
                        </h2>

                        <p className="mt-4 text-base text-[#34383D] leading-relaxed">
                          {industry.description}
                        </p>

                        <div className="mt-6 pt-5 border-t border-[#202124]/10">
                          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#202124]">
                            Key Design Considerations
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {industry.considerations.map((point, pIdx) => (
                              <li
                                key={pIdx}
                                className="flex items-start gap-2.5 text-sm text-[#34383D]"
                              >
                                <Check
                                  className="w-4 h-4 text-[#C9252C] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#202124]/10">
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact')}
                          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-wider text-[#202124] hover:text-[#C9252C] transition-colors cursor-pointer"
                        >
                          Discuss a {industry.title} Project
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
};
