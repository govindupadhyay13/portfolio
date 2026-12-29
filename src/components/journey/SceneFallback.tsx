import { CATEGORY_META } from "@/components/shared/SectionHeading";
import type { TimelineItem } from "@/lib/content-schema";

/**
 * Accessible, zero-WebGL 2D tactical pitch fallback used when WebGL is
 * unavailable or reduced-motion mode is active.
 */
export function SceneFallback({
  items,
  activeIndex,
  progress,
}: {
  items: TimelineItem[];
  activeIndex: number;
  progress: number;
}) {
  const clamped = Math.min(1, Math.max(0, progress));
  const ballX = 36 + clamped * 648;
  const ballY = 120 + Math.sin(clamped * Math.PI * 3.5) * 34;

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#08100C] p-4"
    >
      <svg
        viewBox="0 0 720 240"
        className="h-full max-h-[260px] w-full"
        role="presentation"
      >
        {/* Turf mowing stripes */}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x={i * 60}
            y={0}
            width={60}
            height={240}
            fill={i % 2 === 0 ? "#0B1611" : "#0E1C15"}
          />
        ))}

        {/* Pitch chalk lines */}
        <rect
          x={20}
          y={18}
          width={680}
          height={204}
          fill="none"
          stroke="rgba(243,245,241,0.22)"
          strokeWidth={2}
        />
        <line
          x1={360}
          y1={18}
          x2={360}
          y2={222}
          stroke="rgba(243,245,241,0.22)"
          strokeWidth={2}
        />
        <circle
          cx={360}
          cy={120}
          r={38}
          fill="none"
          stroke="rgba(243,245,241,0.22)"
          strokeWidth={2}
        />
        {/* Goal box on right */}
        <rect
          x={632}
          y={60}
          width={68}
          height={120}
          fill="none"
          stroke="rgba(243,245,241,0.25)"
          strokeWidth={2}
        />
        <rect
          x={700}
          y={88}
          width={14}
          height={64}
          fill="rgba(199,243,107,0.12)"
          stroke="#C7F36B"
          strokeWidth={2}
        />

        {/* Route curve */}
        <path
          d="M 36 120 Q 160 72, 260 120 T 480 120 T 684 120"
          fill="none"
          stroke="rgba(199,243,107,0.45)"
          strokeWidth={3}
          strokeDasharray="6 6"
        />

        {/* Milestone markers */}
        {items.map((item, idx) => {
          const mx = 36 + item.progress * 648;
          const my = 120 + Math.sin(item.progress * Math.PI * 3.5) * 34;
          const isActive = idx === activeIndex;
          const color = CATEGORY_META[item.category].color;

          return (
            <g key={item.id}>
              <circle
                cx={mx}
                cy={my}
                r={isActive ? 11 : 6}
                fill={isActive ? color : "#08100C"}
                stroke={color}
                strokeWidth={2}
              />
              <text
                x={mx}
                y={my - 14}
                textAnchor="middle"
                fill={isActive ? "#F3F5F1" : "#A7B2AB"}
                fontSize="10"
                fontFamily="monospace"
              >
                {item.code}
              </text>
            </g>
          );
        })}

        {/* Ball marker */}
        <circle
          cx={ballX}
          cy={ballY}
          r={10}
          fill="#F3F5F1"
          stroke="#C7F36B"
          strokeWidth={3}
        />
      </svg>
    </div>
  );
}
