import { CircleAlert, CircleCheck, CircleHelp } from 'lucide-react'
import { TRUST } from '../data/transportOptions'

const CONFIG = {
  [TRUST.GENERAL]: {
    icon: CircleCheck,
    label: 'General guidance',
    classes: 'text-teal bg-teal/[0.08] border-teal/20',
  },
  [TRUST.APPROXIMATE]: {
    icon: CircleAlert,
    label: 'Approximate / verify before travel',
    classes: 'text-amber-dark bg-amber/[0.12] border-amber/30',
  },
  [TRUST.UNAVAILABLE]: {
    icon: CircleHelp,
    label: 'Information unavailable',
    classes: 'text-slate bg-slate/[0.08] border-slate/20',
  },
}

export default function TrustTag({ level, customLabel, className = '' }) {
  const cfg = CONFIG[level] || CONFIG[TRUST.GENERAL]
  const Icon = cfg.icon
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[12px] font-mono leading-none ${cfg.classes} ${className}`}
    >
      <Icon size={13} strokeWidth={2.25} />
      {customLabel || cfg.label}
    </span>
  )
}
