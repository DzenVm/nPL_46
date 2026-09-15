// Zestaw ikon rysowany ręcznie pod tę stronę — proste geometrie w jednej
// grubości linii, bez zewnętrznej biblioteki ikon.
import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconGranary(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20 L24 10 L36 20" />
      <path d="M14 20 V38 H34 V20" />
      <line x1="14" y1="27" x2="34" y2="27" />
      <line x1="20" y1="33" x2="28" y2="33" />
    </svg>
  );
}

export function IconTechTree(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <line x1="24" y1="40" x2="24" y2="26" />
      <path d="M24 26 L14 14" />
      <path d="M24 26 L24 12" />
      <path d="M24 26 L34 14" />
      <circle cx="24" cy="40" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="14" cy="14" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="24" cy="12" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="34" cy="14" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconPact(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M10 30 L20 24 L24 27 L28 24 L38 30" />
      <path d="M24 27 L24 12" strokeDasharray="1 5" />
      <circle cx="24" cy="27" r="3.4" />
    </svg>
  );
}

export function IconFog(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="20" r="11" />
      <line x1="24" y1="20" x2="24" y2="11" />
      <line x1="24" y1="20" x2="30" y2="24" />
      <path d="M8 36 Q16 32 24 36 T40 36" strokeDasharray="1 5" />
    </svg>
  );
}

export function IconSeasons(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="24" cy="24" r="14" />
      <line x1="24" y1="10" x2="24" y2="38" />
      <line x1="10" y1="24" x2="38" y2="24" />
    </svg>
  );
}

export function IconSteadyPace(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8 30 Q16 18 24 26 T40 20" />
      <circle cx="8" cy="30" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="40" cy="20" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
