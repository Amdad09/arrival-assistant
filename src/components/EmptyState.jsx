import { CompassIcon } from 'lucide-react'
import Button from './Button'

export default function EmptyState({
  icon: Icon = CompassIcon,
  title,
  description,
  actionLabel,
  actionTo,
}) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-line bg-paper px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal/[0.08] text-teal">
        <Icon size={22} strokeWidth={2} />
      </span>
      <h3 className="mt-4 font-display text-[19px] font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-slate">{description}</p>
      {actionLabel && actionTo && (
        <Button to={actionTo} variant="primary" size="sm" className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
