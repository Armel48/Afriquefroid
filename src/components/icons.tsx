import type { SVGProps } from "react";
import type { ServiceIcon } from "../data/services";
import type { SectorIcon } from "../data/sectors";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ——— Services ——— */

export const ClimateIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3v18M12 3l-2.4 2.4M12 3l2.4 2.4M12 21l-2.4-2.4M12 21l2.4-2.4" />
    <path d="M4.2 7.5l15.6 9M4.2 7.5l-.5 3.3M4.2 7.5l3.2-1M19.8 16.5l.5-3.3M19.8 16.5l-3.2 1" />
    <path d="M19.8 7.5l-15.6 9M19.8 7.5l-3.2-1M19.8 7.5l.5 3.3M4.2 16.5l3.2 1M4.2 16.5l-.5-3.3" />
  </svg>
);

export const VentilationIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="1.6" />
    <path d="M12 10.4c.3-2.6-.6-4.6-2.4-5.2-1.6-.6-3 .7-2.6 2.3.4 1.7 2.4 2.9 5 2.9Z" />
    <path d="M13.4 12.9c2.4 1.3 4.6 1.1 5.6-.5.9-1.4.1-3.1-1.5-3.3-1.7-.2-3.4 1.4-4.1 3.8Z" />
    <path d="M10.6 13.1c-2.6 1-3.9 2.7-3.5 4.6.4 1.6 2.2 2.1 3.3 1 1.2-1.2 1.2-3.3.2-5.6Z" />
    <path d="M3 3.5h5M3 7h3" />
  </svg>
);

export const AirIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="5" rx="1" />
    <rect x="4" y="10.5" width="16" height="5" rx="1" />
    <path d="M7 6.5h10M7 13h10" />
    <path d="M8 18.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5" />
    <path d="M15.5 18.5l1.8 1.8 1.7-1.7" />
  </svg>
);

export const ColdIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
    <path d="M12 7v10M12 7l-1.6 1.6M12 7l1.6 1.6M12 17l-1.6-1.6M12 17l1.6-1.6" />
    <path d="M7.7 9.5l8.6 5M7.7 9.5l.1 2.2M7.7 9.5l2.1-.7M16.3 14.5l-.1-2.2M16.3 14.5l-2.1.7" />
  </svg>
);

export const ControlIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="8" cy="8" r="3.2" />
    <path d="M8 6.2V8l1.4 1" />
    <path d="M14.5 5.5h5M14.5 8.5h3" />
    <path d="M4.5 14h15v5.5h-15z" />
    <path d="M7.5 17h.01M10.5 17h.01M13.5 16v2M16.5 16v2" />
  </svg>
);

export const InstallIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 2.8l7 4v10.4l-7 4-7-4V6.8l7-4Z" />
    <path d="M12 8.2v7.6M8.7 10.1l6.6 3.8M15.3 10.1l-6.6 3.8" />
  </svg>
);

export const MaintenanceIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14.5 6.5a3.5 3.5 0 0 1 4.3-3.4l-2.3 2.3.8 2.2 2.2.8 2.3-2.3" transform="translate(-3 1)" />
    <path d="M3.5 20.5l6.8-6.8" />
    <path d="M17.5 21a3.5 3.5 0 0 1-2.6-5.8l-3.1-3.1M9.8 8.5L7 5.7a3.5 3.5 0 0 1 4.5-4.4L9 3.8l1.2 3 3 1.2 2.5-2.5A3.5 3.5 0 0 1 11.3 10" />
  </svg>
);

export const serviceIcons: Record<ServiceIcon, (p: P) => JSX.Element> = {
  climate: ClimateIcon,
  ventilation: VentilationIcon,
  air: AirIcon,
  cold: ColdIcon,
  control: ControlIcon,
  install: InstallIcon,
  maintenance: MaintenanceIcon,
};

/* ——— Secteurs ——— */

export const HealthIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <path d="M12 7.5v9M7.5 12h9" />
    <path d="M3.5 8.5h1.8l1-1.5 1.4 3 1-1.5" opacity=".001" />
  </svg>
);

export const TertiaryIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 21V5.5L12 3l7 2.5V21" />
    <path d="M3 21h18" />
    <path d="M8.5 8h1.6M13.9 8h1.6M8.5 11.5h1.6M13.9 11.5h1.6M8.5 15h1.6M13.9 15h1.6" />
    <path d="M10.5 21v-3h3v3" />
  </svg>
);

export const IndustryIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 21V10l5 3v-3l5 3V4.5h4V21" />
    <path d="M2.5 21h19" />
    <path d="M14.5 8h1.5M6.5 17h1.5M10.5 17h1.5" />
  </svg>
);

export const HospitalityIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 18v-7M4 14h16v4" />
    <path d="M4 14V6.5" />
    <path d="M8 11.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" />
    <path d="M11.5 11.5h6A2.5 2.5 0 0 1 20 14" />
    <path d="M2.5 21h19" />
  </svg>
);

export const RetailIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16l-1.4 13H5.4L4 7Z" />
    <path d="M8.5 10V5.5a3.5 3.5 0 0 1 7 0V10" />
    <path d="M8 14.5c.6 1.3 2 2 4 2s3.4-.7 4-2" />
  </svg>
);

export const ResidentialIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 11L12 3.5 20.5 11" />
    <path d="M6 9.5V21h12V9.5" />
    <path d="M9.5 13.5h5M9.5 16.5h5" />
  </svg>
);

export const InfrastructureIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 21l1.8-12h2.4L15 21" />
    <path d="M6.5 21h11" />
    <path d="M12 6.5V4M12 4a2.5 2.5 0 0 1 2.5-2.5" opacity="0" />
    <path d="M8.6 6.5h6.8l-.7-3H9.3l-.7 3Z" />
    <path d="M4.5 9.5a9 9 0 0 1 3-2.2M19.5 9.5a9 9 0 0 0-3-2.2" opacity=".6" />
  </svg>
);

export const sectorIcons: Record<SectorIcon, (p: P) => JSX.Element> = {
  health: HealthIcon,
  tertiary: TertiaryIcon,
  industry: IndustryIcon,
  hospitality: HospitalityIcon,
  retail: RetailIcon,
  residential: ResidentialIcon,
  infrastructure: InfrastructureIcon,
};

/* ——— Marque ——— */

export const BrandMark = (p: P) => (
  <svg viewBox="0 0 40 40" fill="none" {...p}>
    <rect x="1" y="1" width="38" height="38" rx="7" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M20 8v24M20 8l-3 3M20 8l3 3M20 32l-3-3M20 32l3-3M9.6 14l20.8 12M9.6 14l-.5 4.2M9.6 14l4-2.3M30.4 26l.5-4.2M30.4 26l-4 2.3M30.4 14L9.6 26M30.4 14l-4-2.3M30.4 14l.5 4.2M9.6 26l4 2.3M9.6 26l-.5-4.2"
      stroke="var(--color-ice)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
