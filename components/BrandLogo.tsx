import React from "react";

export function BrandLogoHorizontal({
  variant = "dark",
  className = "h-8 w-auto",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const isLight = variant === "light";
  const ink = isLight ? "#0F172A" : "#FFFFFF";
  const smallOne = isLight ? "#2563EB" : "#3B82F6";
  const bigOne = isLight ? "#0E7490" : "#22D3EE";
  const divider = isLight ? "#CBD5E1" : "#1E293B";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 189 52"
      fill="none"
      role="img"
      aria-label="F11 Repairs"
      className={className}
    >
      {/* F Upper & Mid (collinear right edges on x + 0.75y = 37) */}
      <path fill={ink} d="M4 8H31L25.75 15H13V20H22L16.75 27H9L4 21V8Z" />
      {/* F Lower Stem (collinear bottom-right cut on x + 0.75y = 37) */}
      <path fill={ink} d="M4 30H11V34.67L4 44V30Z" />
      {/* First 1 (Small 1, flag on x + 0.75y = 41) */}
      <path fill={smallOne} d="M26 20H33V44H26V28H20L26 20Z" />
      {/* Second 1 (Big 1, flag on x + 0.75y = 41) */}
      <path fill={bigOne} d="M35 8H42V44H35V16H29L35 8Z" />
      {/* Divider */}
      <rect x="55" y="12" width="2" height="28" fill={divider} />
      {/* REPAIRS */}
      <path
        fill={ink}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M69 17H79L81 19V25L79 27H72V35H69V17ZM72 20V24H78V20H72ZM76 27L81 35H77.5L72.5 27H76Z"
      />
      <path
        fill={ink}
        d="M88 17H99V20H91V24.5H97V27.5H91V32H99V35H88V17Z"
      />
      <path
        fill={ink}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M106 17H116L118 19V25L116 27H109V35H106V17ZM109 20V24H115V20H109Z"
      />
      <path
        fill={ink}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M129 17H132L137 35H133.5L132.3 30.5H128.7L127.5 35H124L129 17ZM130.5 21L129.3 27.5H131.7L130.5 21Z"
      />
      <rect x="144" y="17" width="3" height="18" fill={ink} />
      <path
        fill={ink}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M154 17H164L166 19V25L164 27H157V35H154V17ZM157 20V24H163V20H157ZM161 27L166 35H162.5L157.5 27H161Z"
      />
      <path
        fill={ink}
        d="M175 17H185V20H176V24.5H183L185 26.5V33L183 35H173V32H182V27.5H175L173 25.5V19L175 17Z"
      />
    </svg>
  );
}

export function BrandMarkSquare({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="F11 Repairs"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#060914" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="13"
        stroke="#4F46E5"
        strokeWidth="2"
      />
      {/* F Upper & Mid */}
      <path
        fill="#FFFFFF"
        d="M13 14H40L34.75 21H22V26H31L25.75 33H18L13 27V14Z"
      />
      {/* F Lower Stem */}
      <path fill="#FFFFFF" d="M13 36H20V40.67L13 50V36Z" />
      {/* First 1 (Small 1, Vivid Blue) */}
      <path fill="#3B82F6" d="M35 26H42V50H35V34H29L35 26Z" />
      {/* Second 1 (Big 1, Electric Cyan) */}
      <path fill="#22D3EE" d="M44 14H51V50H44V22H38L44 14Z" />
    </svg>
  );
}
