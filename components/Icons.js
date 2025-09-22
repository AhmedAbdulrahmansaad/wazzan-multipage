export const TruckSVG = ({ color = "#ef4444", size = 28 }) => (
  <svg width={size} height={(size * 18) / 28} viewBox="0 0 28 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="4" width="15" height="8" rx="1.5" fill={color} />
    <path d="M16 6h5l3 3v3h-8V6z" fill={color} />
    <circle cx="7" cy="14.5" r="2.2" fill="#1f2937" />
    <circle cx="20" cy="14.5" r="2.2" fill="#1f2937" />
    <rect x="20.2" y="7.2" width="2.8" height="2.3" fill="#ffffff" rx="0.3" />
  </svg>
)
export const WeighbridgeSVG = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2" y="16" width="20" height="4" rx="1.5" fill="#64748b" />
    <rect x="4" y="6" width="16" height="8" rx="1.5" fill="#94a3b8" />
    <circle cx="12" cy="10" r="2.2" fill="#0ea5e9" />
  </svg>
)
