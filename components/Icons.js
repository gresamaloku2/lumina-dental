export function Icon({ name, size = 22, className = "" }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round",
    className, "aria-hidden": true,
  };
  const paths = {
    home: <><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="m9 15 2 2 4-4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    tooth: <><path d="M7.5 3.5C5 3.5 3.5 5.5 3.5 8.5c0 2.4.8 3.6 1.4 6 .5 2.1.9 6 2.9 6s2-3.5 4.2-3.5 2.2 3.5 4.2 3.5 2.4-3.9 2.9-6c.6-2.4 1.4-3.6 1.4-6 0-3-1.5-5-4-5-1.7 0-2.7.8-4.5.8s-2.8-.8-4.5-.8Z"/></>,
    sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="M19 16v4M17 18h4"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></>,
    crown: <><path d="m3 8 4 4 5-6 5 6 4-4-2 10H5L3 8Z"/><path d="M5 21h14"/></>,
    bridge: <><path d="M3 16h18M5 16V9M19 16V9"/><path d="M3 9c2-3 4-3 6 0M15 9c2-3 4-3 6 0"/><path d="M9 13h6"/></>,
    implant: <><path d="M9 3h6v5l-3 3-3-3V3Z"/><path d="M12 11v9"/><path d="M9 14h6M9 17h6"/></>,
    braces: <><rect x="4" y="6" width="16" height="12" rx="4"/><path d="M8 6v12M12 6v12M16 6v12"/><path d="M7 11h10"/></>,
    veneer: <><path d="M7 4h10l-1 16H8L7 4Z"/><path d="M9 8h6"/></>,
    surgery: <><path d="m14 4 6 6-9 9-6-6 9-9Z"/><path d="m5 19 3-3"/><path d="M11 8 9 6"/></>,
    stethoscope: <><path d="M6 4v5a4 4 0 0 0 8 0V4"/><path d="M6 4H4M14 4h2"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/></>,
    star: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z"/></>,
    check: <path d="m5 12 4 4 10-10"/>,
    phone: <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></>,
    pin: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></>,
    bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    logout: <><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="m15 8 4 4-4 4M19 12H9"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20V8"/><path d="M2 20h20"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21h-3v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-3h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 2-2 .1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3h3v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21v3h-.1a1.7 1.7 0 0 0-1.5 1Z"/></>,
    logo: <><path d="M7.5 3.5C5 3.5 3.5 5.5 3.5 8.5c0 2.4.8 3.6 1.4 6 .5 2.1.9 6 2.9 6s2-3.5 4.2-3.5 2.2 3.5 4.2 3.5 2.4-3.9 2.9-6c.6-2.4 1.4-3.6 1.4-6 0-3-1.5-5-4-5-1.7 0-2.7.8-4.5.8s-2.8-.8-4.5-.8Z"/><path d="M9 9.5c1-1 2.5-1.2 3-.2s.4 2 1 2.2 2-.8 2.5-1.5"/></>,
  };
  return <svg {...p}>{paths[name] || paths.sparkle}</svg>;
}
