/**
 * Decorative, non-interactive background art for the whole site. It is fixed to the viewport
 * and sits behind every page, so render it once, as the first child of the site shell.
 */
export function SiteBackdrop() {
  // Gear outline built from a simple polygon so it stays crisp at any size.
  const teeth = 12;
  const gearPoints = Array.from({ length: teeth * 4 }, (_, i) => {
    const step = (Math.PI * 2) / (teeth * 4);
    const angle = i * step;
    const radius = i % 4 === 0 || i % 4 === 1 ? 92 : 74;
    return `${(100 + Math.cos(angle) * radius).toFixed(1)},${(100 + Math.sin(angle) * radius).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="site-backdrop" aria-hidden="true">
      <span className="hero-blob hero-blob--green" />
      <span className="hero-blob hero-blob--gold" />
      <span className="hero-blob hero-blob--coral" />

      <svg className="hero-art hero-art--dots" viewBox="0 0 220 220" fill="none">
        <defs>
          <pattern id="site-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.8" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="220" height="220" fill="url(#site-dots)" />
      </svg>

      <svg className="hero-art hero-art--gear" viewBox="0 0 200 200" fill="none">
        <polygon points={gearPoints} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="100" cy="100" r="46" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth="2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="100"
            x2={100 + Math.cos((deg * Math.PI) / 180) * 46}
            y2={100 + Math.sin((deg * Math.PI) / 180) * 46}
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      </svg>

      <svg className="hero-art hero-art--orbit" viewBox="0 0 240 240" fill="none">
        <ellipse cx="120" cy="120" rx="108" ry="40" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="120" cy="120" rx="108" ry="40" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 120 120)" />
        <ellipse cx="120" cy="120" rx="108" ry="40" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 120 120)" />
        <circle cx="120" cy="120" r="9" fill="currentColor" />
        <circle cx="228" cy="120" r="6" fill="currentColor" />
        <circle cx="66" cy="213" r="6" fill="currentColor" />
        <circle cx="66" cy="27" r="6" fill="currentColor" />
      </svg>

      <svg className="hero-art hero-art--rings" viewBox="0 0 300 300" fill="none">
        {[40, 80, 120, 160].map((r) => (
          <circle key={r} cx="150" cy="150" r={r} stroke="currentColor" strokeWidth="1.4" />
        ))}
      </svg>

      <svg className="hero-shape hero-shape--plus" viewBox="0 0 40 40" fill="none">
        <path d="M20 6v28M6 20h28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <svg className="hero-shape hero-shape--triangle" viewBox="0 0 40 40" fill="none">
        <path d="M20 6 35 33H5L20 6Z" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
      <svg className="hero-shape hero-shape--circle" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="3.5" />
      </svg>
      <svg className="hero-shape hero-shape--wave" viewBox="0 0 80 24" fill="none">
        <path d="M3 12c8-14 14-14 22 0s14 14 22 0 14-14 22 0" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      <svg className="hero-shape hero-shape--square" viewBox="0 0 40 40" fill="none">
        <rect x="9" y="9" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="3.5" />
      </svg>
    </div>
  );
}
