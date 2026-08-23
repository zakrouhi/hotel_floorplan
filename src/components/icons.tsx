/* Icônes SVG inline — jeu de tracés 24×24, style trait */

export const P: Record<string, string> = {
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 0 0-4.2 10.3c.7.7 1.2 1.6 1.2 2.7h6c0-1.1.5-2 1.2-2.7A6 6 0 0 0 12 3Z",
  snow: "M12 3v18 M5 7.5l14 9 M19 7.5l-14 9",
  flame:
    "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3 1.07-2.14 2.5-3.5 4.5-4 0 0 .5 2.5 2 4 1.5 1.5 2 3 2 4.5a6.5 6.5 0 1 1-13 0c0-1.5.5-3 1.5-4.5.5 1 1 1.5 1.5 1.5Z",
  tv: "M4 5h16v11H4Z M8 20h8 M12 16v4",
  moon: "M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z",
  sparkle:
    "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z M19 15.5l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3 M5 11h14v9H5Z M12 14.5V17",
  motion:
    "M3 9.5a13.5 13.5 0 0 1 18 0 M6.5 13.5a8.5 8.5 0 0 1 11 0 M9.8 17a4 4 0 0 1 4.4 0 M12 20.5h.01",
  door: "M4 21h16 M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M14.5 12h.01",
  thermo: "M10 4a2 2 0 1 1 4 0v9.3a4.5 4.5 0 1 1-4 0V4Z M12 9v6",
  drop: "M12 3s6 6.7 6 11a6 6 0 0 1-12 0c0-4.3 6-11 6-11Z",
  bolt: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z",
  sun: "M12 5V2.5 M12 21.5V19 M5 12H2.5 M21.5 12H19 M6.3 6.3 4.5 4.5 M19.5 19.5l-1.8-1.8 M19.5 4.5l-1.8 1.8 M6.3 17.7l-1.8 1.8 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  expand: "M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5",
  compress: "M9 4v5H4 M15 4v5h5 M9 20v-5H4 M15 20v-5h5",
  leaf: "M5 19C5 10.5 10.5 5 20 4.5 19.5 14 14 19.5 7 19.5c-.7 0-1.4-.2-2-.5Z M5 19c2.5-5 5.5-8 10-10.5",
  server: "M3 5h18v6H3Z M3 13h18v6H3Z M7 8h.01 M7 16h.01 M11 8h.01 M11 16h.01",
  alert: "M12 3 2.5 19.5h19L12 3Z M12 9.5V14 M12 17h.01",
  key: "M21 2l-9.6 9.6 M15.5 7.5l3 3L22 7l-3-3 M11.4 11.6a5 5 0 1 1-7 7 5 5 0 0 1 7-7Z",
  blinds: "M3 5h18 M3 9h18 M3 13h10 M7 5v12 M7 17l-2-2 M7 17l2-2",
  x: "M6 6l12 12 M18 6 6 18",
  check: "M5 13l4 4L19 7",
  chevron: "M9 6l6 6-6 6",
  power: "M12 3v8 M6.3 6.3a8 8 0 1 0 11.4 0",
  grid: "M3 9h18 M3 15h18 M9 3v18 M15 3v18",
};

export function I({
  d,
  size = 18,
  sw = 2,
  className,
}: {
  d: string;
  size?: number;
  sw?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
