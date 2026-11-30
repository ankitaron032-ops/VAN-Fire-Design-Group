import React from 'react';
import { BrandLogo } from './BrandLogo';
import { PageRoute, SERVICES_DATA } from '../data/siteData';
import { LegalModalType } from './LegalModal';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenLegal: (type: LegalModalType) => void;
}

const FOOTER_NAV: { label: string; route: PageRoute }[] = [
  { label: 'About', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Industries', route: '/industries' },
  { label: 'Careers', route: '/careers' },
  { label: 'Contact', route: '/contact' },
];

const FOOTER_SERVICES = [
  { label: 'Sprinkler Design', hash: 'fire-sprinkler-design' },
  { label: 'Hydraulic Calculations', hash: 'hydraulic-calculations' },
  { label: 'Fire Pump Systems', hash: 'fire-pump-systems' },
  { label: 'Standpipe Systems', hash: 'standpipe-systems' },
  { label: 'BIM Coordination', hash: 'bim-3d-coordination' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  // Ensure footer service hashes align with defined service IDs
  const validServiceIds = new Set(SERVICES_DATA.map((s) => s.id));

  return (
    <footer className="bg-[#202124] text-white border-t border-[#34383D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              aria-label="VAN Fire Design Group Home"
              className="inline-block"
            >
              <BrandLogo variant="inverse" />
            </a>
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-xs">
              Fire protection design. Engineered for safety.
            </p>
            <div className="pt-2">
              <p className="font-mono text-xs uppercase tracking-wider text-[#858A90]">
                Markets Served
              </p>
              <p className="text-sm text-white mt-1.5 font-medium">
                United States <span className="text-[#C9252C] mx-1.5" aria-hidden="true">·</span> Canada
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#858A90]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(e, item.route)}
                    className="text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#858A90]">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((svc) => (
                <li key={svc.hash}>
                  <a
                    href={`/services#${svc.hash}`}
                    onClick={(e) =>
                      handleLink(
                        e,
                        '/services',
                        validServiceIds.has(svc.hash) ? svc.hash : undefined
                      )
                    }
                    className="text-[#D1D5DB] hover:text-white transition-colors"
                  >
                    {svc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#858A90]">
              Project Inquiries
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#D1D5DB]">
              <div>
                <p className="text-xs text-[#858A90]">Email</p>
                <a
                  href="mailto:info@vanfiredesigngroup.com"
                  className="font-mono text-xs text-white hover:text-[#C9252C] transition-colors mt-0.5 inline-block"
                >
                  info@vanfiredesigngroup.com
                </a>
              </div>
              <div>
                <p className="text-xs text-[#858A90]">Telephone</p>
                <a
                  href="tel:+19862263680"
                  className="font-mono text-xs text-white hover:text-[#C9252C] transition-colors mt-0.5 inline-block tabular-nums"
                >
                  986-226-3680
                </a>
              </div>
              <div>
                <p className="text-xs text-[#858A90]">Location</p>
                <p className="font-mono text-xs text-white mt-0.5">
                  [Primary Address Placeholder — US &amp; Canada]
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="inline-flex items-center px-4 py-2 bg-[#C9252C] hover:bg-[#A61B21] text-white text-xs font-display font-bold uppercase tracking-wider transition-colors"
                >
                  Request a Quote
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-8 border-t border-[#34383D] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#858A90]">
          <p>&copy; VAN Fire Design Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('accessibility')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Accessibility Statement
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
