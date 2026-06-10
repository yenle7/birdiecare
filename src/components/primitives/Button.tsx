import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  children: ReactNode
  fullWidth?: boolean
}

export default function Button({
  variant = 'primary',
  children,
  fullWidth = true,
  className = '',
  disabled,
  ...rest
}: ButtonProps) {
  const base =
    'h-14 rounded-pill font-sans font-medium text-base transition-opacity focus-visible:outline-2 focus-visible:outline-coral focus-visible:outline-offset-2'

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-coral text-cream',
    secondary: 'bg-transparent text-coral border border-coral',
    ghost: 'bg-transparent text-ink-3',
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={[
        base,
        variants[variant],
        fullWidth ? 'w-full' : '',
        disabled ? 'opacity-50' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  )
}
