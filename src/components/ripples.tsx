/** Faint water ripples, like the app's sign-in screen. Purely decorative. */
export function Ripples({ className = "" }: { className?: string }) {
  const width = 1440;
  const lines = Array.from({ length: 6 }, (_, i) => {
    const y = 40 + i * 26;
    const amplitude = 6 + i * 1.5;
    const wavelength = width / (1.4 + i * 0.15);
    let d = `M 0 ${y}`;
    for (let x = 0; x <= width; x += 12) {
      const dy = Math.sin((x / wavelength) * Math.PI * 2 + i) * amplitude;
      d += ` L ${x} ${(y + dy).toFixed(1)}`;
    }
    return { d, opacity: 0.16 - i * 0.022 };
  });

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} 220`}
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full ${className}`}
    >
      {lines.map((line, i) => (
        <path
          key={i}
          d={line.d}
          fill="none"
          stroke="white"
          strokeOpacity={line.opacity}
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
