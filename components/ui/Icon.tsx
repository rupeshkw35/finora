import type { IconName } from "@/data/type";

const paths: Record<IconName, React.ReactNode> = {
  chart: (
    <>
      <path d="M4 20V13h3v7m4 0V9h3v11m4 0V4h3v16" />
      <path d="m3 9 6-5 5 2 6-5" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 8 3v6c0 5-8 10-8 10S4 16 4 11V5l8-3Z" />
      <path d="m8 11 3 3 5-6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3" />
    </>
  ),
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
  headphones: (
    <>
      <path d="M3 14v-3a9 9 0 0 1 18 0v6a4 4 0 0 1-4 4h-3" />
      <rect x="2" y="11" width="5" height="8" rx="2" />
      <rect x="17" y="11" width="5" height="8" rx="2" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="9" cy="5" rx="6" ry="3" />
      <path d="M3 5v9c0 4 12 4 12 0V5M3 10c0 4 12 4 12 0m3-2c4 0 4 6 0 6m-1 7c6 0 6-7 2-7" />
    </>
  ),
  rocket: (
    <>
      <path d="M9 15 4 20l1-6-3-3 6-1c2-6 7-8 13-8 0 6-2 11-8 13l-1 6-3-3Z" />
      <circle cx="15" cy="8" r="2" />
    </>
  ),
  document: (
    <>
      <path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 4h8" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 2h10v7a5 5 0 0 1-10 0V2Zm0 2H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 3v6m-5 2h10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
    </>
  ),
  phone: (
    <path d="m7 3 3 5-3 2a14 14 0 0 0 7 7l2-3 5 3-1 4C11 23 1 13 3 4l4-1Z" />
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 5 9 8 9-8" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4" ry="10" />
      <path d="M2 12h20" />
    </>
  ),
  leaf: (
    <>
      <path d="M4 20c1-11 8-15 17-17-1 11-5 18-14 15M4 21 16 9" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="12" rx="3" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v3" />
    </>
  ),
};
export function Icon({
  name,
  className = "size-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`shrink-0 stroke-[1.5] ${className}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
export function Arrow({ className = "size-4.5" }: { className?: string }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h15m-5-5 5 5-5 5" />
    </svg>
  );
}
