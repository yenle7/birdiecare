type RingProgressProps = {
  /** 0.0 = empty, 1.0 = full, >1.0 = over target */
  fill: number
  /** 88px for priority rings, 56px for secondary */
  size: 88 | 56
  /** Enables gentle pulse animation until fill ≥ 0.5 */
  priority?: boolean
  className?: string
}

const STROKE: Record<88 | 56, number> = { 88: 8, 56: 6 }

export default function RingProgress({ fill, size, priority = false, className = '' }: RingProgressProps) {
  const sw = STROKE[size]
  const radius = (size - sw) / 2
  const circumference = 2 * Math.PI * radius
  const clipped = Math.min(Math.max(fill, 0), 1)
  const dashoffset = circumference * (1 - clipped)

  const arcColor = fill >= 1.0 ? '#3DAB8A' : '#D85A30'
  const showAmber = fill >= 1.2
  const shouldPulse = priority && fill < 0.5

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={[shouldPulse ? 'ring-pulse' : '', className].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      {/* Empty track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#EDE8E0"
        strokeWidth={sw}
      />
      {/* Filled arc — starts from 12 o'clock via rotation */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={arcColor}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashoffset}
        style={{
          transform: 'rotate(-90deg)',
          transformOrigin: `${size / 2}px ${size / 2}px`,
          transition: 'stroke-dashoffset 400ms ease-out, stroke 200ms ease',
        }}
      />
      {/* Amber overlay when over-target */}
      {showAmber && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F0A830"
          strokeWidth={sw}
          strokeOpacity={0.35}
          strokeDasharray={circumference}
          strokeDashoffset={0}
          style={{
            transform: 'rotate(-90deg)',
            transformOrigin: `${size / 2}px ${size / 2}px`,
          }}
        />
      )}
    </svg>
  )
}
