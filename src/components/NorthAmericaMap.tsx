import React from 'react';

export const NorthAmericaMap: React.FC = () => {
  return (
    <div className="relative bg-[#202124] border border-[#34383D] p-6 sm:p-8 cad-grid-bg-dark overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#34383D] pb-4 mb-6">
        <div>
          <p className="font-mono text-xs text-[#858A90] tracking-wider uppercase">
            Regional Service Scope
          </p>
          <p className="font-display text-base font-semibold text-white mt-0.5">
            United States &amp; Canada
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-[#858A90]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#34383D] border border-white/30 inline-block" aria-hidden="true" />
            Canada
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#C9252C] inline-block" aria-hidden="true" />
            United States
          </span>
        </div>
      </div>

      {/* Clean architectural stylized North America vector geometry */}
      <svg
        viewBox="0 0 640 420"
        className="w-full h-auto"
        role="img"
        aria-label="Stylized architectural map highlighting Canada and the United States"
      >
        {/* Latitude / longitude architectural reference lines */}
        <g stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1">
          <line x1="0" y1="84" x2="640" y2="84" />
          <line x1="0" y1="168" x2="640" y2="168" />
          <line x1="0" y1="252" x2="640" y2="252" />
          <line x1="0" y1="336" x2="640" y2="336" />
          <line x1="128" y1="0" x2="128" y2="420" />
          <line x1="256" y1="0" x2="256" y2="420" />
          <line x1="384" y1="0" x2="384" y2="420" />
          <line x1="512" y1="0" x2="512" y2="420" />
        </g>

        {/* Alaska */}
        <path
          d="M62 88 L112 72 L134 92 L132 146 L94 150 L68 134 L48 110 Z"
          fill="#C9252C"
          fillOpacity="0.88"
          stroke="#202124"
          strokeWidth="2"
        />

        {/* Canada architectural polygon */}
        <path
          d="M134 92 L195 62 L255 44 L318 38 L374 52 L416 74 L434 114 L468 118 L518 112 L556 138 L536 176 L496 196 L464 198 L446 218 L414 214 L386 226 L364 212 L338 208 L296 208 L234 208 L174 206 L142 194 L132 146 Z"
          fill="#34383D"
          stroke="#858A90"
          strokeWidth="1.5"
        />

        {/* Hudson Bay cutout subtle accent */}
        <path
          d="M358 118 L392 114 L406 146 L384 174 L356 158 Z"
          fill="#202124"
          stroke="#858A90"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Contiguous United States architectural polygon */}
        <path
          d="M142 194 L174 206 L234 208 L296 208 L338 208 L364 212 L386 226 L414 214 L446 218 L464 198 L496 196 L516 212 L498 242 L476 268 L454 302 L442 332 L428 358 L412 342 L396 322 L352 324 L322 336 L296 364 L274 344 L244 334 L214 330 L176 318 L152 294 L136 252 Z"
          fill="#C9252C"
          fillOpacity="0.88"
          stroke="#202124"
          strokeWidth="2"
        />

        {/* 49th Parallel border highlight */}
        <line
          x1="142"
          y1="204"
          x2="362"
          y2="208"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeOpacity="0.65"
        />

        {/* Subtle Mexico / Central boundary silhouette in muted slate for geographic context */}
        <path
          d="M176 318 L214 330 L244 334 L274 344 L296 364 L288 394 L258 402 L222 384 L192 356 Z"
          fill="#2B2E33"
          stroke="#34383D"
          strokeWidth="1"
        />

        {/* Clean region labels without fake office pins */}
        <g fontFamily="Archivo, sans-serif" fontWeight="700" fontSize="13" letterSpacing="0.14em">
          <text x="274" y="156" fill="#FFFFFF" textAnchor="middle">
            CANADA
          </text>
          <text x="318" y="278" fill="#FFFFFF" textAnchor="middle">
            UNITED STATES
          </text>
        </g>
        <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D1D5DB">
          <text x="274" y="174" textAnchor="middle">
            NBC / NFC · NFPA STANDARDS
          </text>
          <text x="318" y="296" textAnchor="middle">
            IBC / IFC · NFPA STANDARDS
          </text>
        </g>
      </svg>

      <div className="mt-5 pt-4 border-t border-[#34383D] flex flex-wrap items-center justify-between gap-4 text-xs text-[#D1D5DB]">
        <span>Code-aligned coordination across US &amp; Canadian jurisdictions</span>
        <span className="font-mono text-[#858A90]">50 STATES · 10 PROVINCES &amp; 3 TERRITORIES</span>
      </div>
    </div>
  );
};
