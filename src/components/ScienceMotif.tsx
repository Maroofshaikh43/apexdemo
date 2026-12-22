export function ScienceMotif() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="apex-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#apex-grid)" />
      </svg>

      {/* Delicate geometric science line motif: atomic orbitals, benzene ring, wave */}
      <svg
        className="absolute -right-24 -top-12 h-[540px] w-[540px] sm:-right-12 sm:top-0 lg:right-8 lg:top-1/2 lg:h-[600px] lg:w-[600px] lg:-translate-y-1/2"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer reference circles */}
        <circle
          cx="320"
          cy="300"
          r="210"
          stroke="#FFFFFF"
          strokeWidth="0.8"
          strokeDasharray="4 8"
          opacity="0.12"
        />
        <circle
          cx="320"
          cy="300"
          r="150"
          stroke="#D4A94B"
          strokeWidth="0.75"
          opacity="0.16"
        />

        {/* Atomic orbital ellipses */}
        <g transform="translate(320 300)" opacity="0.22">
          <ellipse
            cx="0"
            cy="0"
            rx="190"
            ry="68"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="190"
            ry="68"
            transform="rotate(60)"
            stroke="#FFFFFF"
            strokeWidth="1"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="190"
            ry="68"
            transform="rotate(120)"
            stroke="#D4A94B"
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="7" fill="#D4A94B" opacity="0.9" />
          <circle cx="0" cy="0" r="15" stroke="#D4A94B" strokeWidth="1" />
          <circle cx="190" cy="0" r="4" fill="#FFFFFF" />
          <circle
            cx="-95"
            cy="164.5"
            r="4"
            fill="#FFFFFF"
          />
          <circle
            cx="-95"
            cy="-164.5"
            r="4"
            fill="#D4A94B"
          />
        </g>

        {/* Benzene hexagonal lattice accent */}
        <g transform="translate(74 410)" stroke="#FFFFFF" strokeWidth="1" opacity="0.16">
          <polygon points="40,0 74.6,20 74.6,60 40,80 5.4,60 5.4,20" />
          <circle cx="40" cy="40" r="21" stroke="#D4A94B" />
          <line x1="74.6" y1="20" x2="102" y2="4" />
          <line x1="40" y1="80" x2="40" y2="108" />
          <line x1="5.4" y1="20" x2="-20" y2="5" />
        </g>

        {/* Secondary sine wave line */}
        <path
          d="M 0 510 Q 75 460 150 510 T 300 510 T 450 510 T 600 510"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity="0.12"
        />

        {/* Delicate scientific formula annotations */}
        <g
          fill="#FFFFFF"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="13"
          opacity="0.16"
        >
          <text x="120" y="130">F = ma</text>
          <text x="445" y="145" fill="#D4A94B">E = mc²</text>
          <text x="462" y="455">PV = nRT</text>
          <text x="195" y="545">λ = h / p</text>
        </g>
      </svg>

      {/* Bottom fade into deep forest background for clean contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D2E] via-[#0F3D2E]/90 to-[#0F3D2E]/45" />
    </div>
  );
}
