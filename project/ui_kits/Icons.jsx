// Icons.jsx — inline Lucide SVG paths used across both UI kits.
// Stroke is 2 by default; set strokeWidth={2.5} for elder surface.

const SVG = ({ children, size = 24, stroke = 'currentColor', strokeWidth = 2, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const IconMap        = (p) => <SVG {...p}><path d="M3 6v15l6-3 6 3 6-3V3l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></SVG>;
const IconScan       = (p) => <SVG {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></SVG>;
const IconHandHeart  = (p) => <SVG {...p}><path d="M11 14h2a2 2 0 0 1 0 4h-3l-3 2v-4H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M15.4 17.5a2.5 2.5 0 1 1 3.6-3.5 2.5 2.5 0 1 1 3.6 3.5L19 21Z"/></SVG>;
const IconPin        = (p) => <SVG {...p}><path d="M20 10c0 7-8 13-8 13s-8-6-8-13a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></SVG>;
const IconSparkles   = ({ size = 24, fill = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill}>
    <path d="M12 2 14.5 8.5 21 11 14.5 13.5 12 20 9.5 13.5 3 11 9.5 8.5Z"/>
  </svg>
);
const IconMic        = (p) => <SVG {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/><path d="M12 19v3"/></SVG>;
const IconPlay       = (p) => <SVG {...p}><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4Z"/></SVG>;
const IconGift       = (p) => <SVG {...p}><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8V21M3 12h18"/><path d="M8 8V5a3 3 0 0 1 4-1.5"/><path d="M16 8V5a3 3 0 0 0-4-1.5"/></SVG>;
const IconAmbulance  = (p) => <SVG {...p}><path d="M19 17h2v-3l-3-7H6L3 14v3h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M10 8v3M8.5 9.5h3"/></SVG>;
const IconScissors   = (p) => <SVG {...p}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></SVG>;
const IconHome       = (p) => <SVG {...p}><path d="M3 11 12 3l9 8"/><path d="M5 9.5V21h14V9.5"/></SVG>;
const IconClock      = (p) => <SVG {...p}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></SVG>;
const IconBook       = (p) => <SVG {...p}><path d="M2 4v15a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V4"/><path d="M2 4l10 5 10-5"/></SVG>;
const IconUsers      = (p) => <SVG {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></SVG>;
const IconBell       = (p) => <SVG {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></SVG>;
const IconChevLeft   = (p) => <SVG {...p}><path d="M15 18l-6-6 6-6"/></SVG>;
const IconChevRight  = (p) => <SVG {...p}><path d="M9 18l6-6-6-6"/></SVG>;
const IconX          = (p) => <SVG {...p}><path d="M18 6 6 18M6 6l12 12"/></SVG>;
const IconWallet     = (p) => <SVG {...p}><path d="M3 10V6l9-3 9 3v4"/><path d="M3 10h18"/><path d="M3 10v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8"/><path d="M8 14v2M12 14v2M16 14v2"/></SVG>;
const IconWaveform   = (p) => <SVG {...p}><path d="M2 12h2M22 12h-2M6 8v8M10 4v16M14 6v12M18 10v4"/></SVG>;
const IconUser       = (p) => <SVG {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></SVG>;
const IconCheck      = (p) => <SVG {...p}><path d="M20 6 9 17 4 12"/></SVG>;

Object.assign(window, {
  IconMap, IconScan, IconHandHeart, IconPin, IconSparkles, IconMic, IconPlay,
  IconGift, IconAmbulance, IconScissors, IconHome, IconClock, IconBook,
  IconUsers, IconBell, IconChevLeft, IconChevRight, IconX, IconWallet,
  IconWaveform, IconUser, IconCheck,
});
