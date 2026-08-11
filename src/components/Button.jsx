import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-teal text-paper hover:bg-teal-dark active:bg-teal-dark',
  amber: 'bg-amber text-ink hover:bg-amber-dark active:bg-amber-dark',
  ghost: 'bg-transparent text-ink border border-ink/15 hover:border-ink/30 hover:bg-ink/[0.03]',
  outlineLight: 'bg-transparent text-paper border border-paper/40 hover:border-paper/70 hover:bg-paper/[0.06]',
}

const SIZES = {
  md: 'text-[15px] px-5 py-3',
  lg: 'text-[16px] px-7 py-4',
  sm: 'text-[14px] px-4 py-2.5',
}

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  full = false,
  icon: Icon,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-body font-semibold tracking-tight transition-colors duration-150 ${VARIANTS[variant]} ${SIZES[size]} ${full ? 'w-full' : ''} ${className}`

  const content = (
    <>
      {Icon && <Icon size={18} strokeWidth={2.25} />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  )
}
