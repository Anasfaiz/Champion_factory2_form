const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinejoin: "round",
  strokeLinecap: "round",
  "aria-hidden": true,
  className: "size-7 shrink-0",
} as const;

export const CricketIcon = () => (
  <svg {...iconProps}>
    <path d="M40 5 30 15" strokeWidth={5} />
    <path d="m25 13 10 10-19 19c-2 2-6 1-8-1s-3-6-1-8z" />
    <circle cx="38" cy="37" r="6" />
    <path d="M35 33c2 2 2 6 0 8" />
  </svg>
);

export const FootballIcon = () => (
  <svg {...iconProps}>
    <circle cx="24" cy="24" r="19" />
    <path d="m24 16 7.6 5.5-2.9 9h-9.4l-2.9-9z" fill="currentColor" />
    <path d="M24 16V9m7.6 12.500 6.900-2.500M28.700 30.500l4.300 6M19.300 30.500l-4.300 6M16.400 21.500 9.500 19M17 6.500l7 2.500 7-2.500M5 23l4.500-4-1-6.500M43 23l-4.500-4 1-6.500M10 37l5-.5 4 6M38 37l-5-.5-4 6" />
  </svg>
);
