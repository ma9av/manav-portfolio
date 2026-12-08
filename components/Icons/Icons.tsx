type IconProps = { size?: number };

const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

// Arrow pointing up and to the right, for links that leave the site.
export function ArrowUpRightIcon({ size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...common}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

// Open book, for the case study link.
export function BookIcon({ size = 16 }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} {...common}>
      <path d="M8 3.8C6.6 2.9 4.6 2.6 2 2.8v9.4c2.6-.2 4.6.1 6 1 1.4-.9 3.4-1.2 6-1V2.8c-2.6-.2-4.6.1-6 1ZM8 3.8v9.4" />
    </svg>
  );
}
