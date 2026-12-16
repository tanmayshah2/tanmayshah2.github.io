type LogoProps = {
  className?: string
  title?: string
}

export function Logo({ className, title = 'Nakoda Associates' }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <path
        d="M12 52V18L32 6L52 18V52H40V34H24V52H12Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect
        x="29"
        y="16"
        width="6"
        height="7"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M18 52V28L32 20L46 28V52"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.45"
      />
    </svg>
  )
}
