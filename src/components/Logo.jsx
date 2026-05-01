export default function Logo({ size = 30, color = '#D85A30', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 18 Q8 10 16 10 Q22 10 24 14 L26 13 L25 16 L26 18 Q24 22 18 22 L12 22 Q8 22 8 18 Z"
        fill={color}
      />
      <circle cx="20" cy="14" r="1.2" fill="white" />
      <path d="M11 22 Q12 25 14 25" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M16 22 Q17 26 20 26" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
