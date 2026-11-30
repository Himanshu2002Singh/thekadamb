import type { ReactNode } from "react";

const PROMISES: Array<{ label: string; icon: ReactNode }> = [
  {
    label: "Solid wood only",
    icon: (
      <>
        <path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10Z" />
        <path d="M12 9v12" />
      </>
    ),
  },
  { label: "Hand-finished joinery", icon: <path d="M4 20 15 9m-3-3 6 6M14 4l6 6-3 3-6-6 3-3Z" /> },
  {
    label: "Quality inspected",
    icon: (
      <>
        <path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    label: "Export-ready packing",
    icon: (
      <>
        <path d="M3 7l9-4 9 4v10l-9 4-9-4V7Z" />
        <path d="m3 7 9 4 9-4M12 11v10" />
      </>
    ),
  },
];

export function TrustStrip() {
  return (
    <div className="trust wood">
      <ul className="container">
        {PROMISES.map(({ label, icon }) => (
          <li key={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {icon}
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
