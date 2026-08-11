import {
  Siren,
  Shield,
  Cross,
  Plane,
  Building2,
  FileWarning,
  Smartphone,
  Car,
  HeartPulse,
} from 'lucide-react'
import TrustTag from './TrustTag'

const ICONS = {
  siren: Siren,
  shield: Shield,
  cross: Cross,
  plane: Plane,
  hospital: HeartPulse,
  building: Building2,
  document: FileWarning,
  phone: Smartphone,
  car: Car,
}

export default function EmergencyCard({ category }) {
  const Icon = ICONS[category.icon] || Shield

  return (
    <div
      className={`rounded-lg border bg-paper p-5 shadow-card transition-shadow hover:shadow-raised ${
        category.priority ? 'border-alert/30' : 'border-line'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
              category.priority ? 'bg-alert/10 text-alert' : 'bg-teal/[0.08] text-teal'
            }`}
          >
            <Icon size={20} strokeWidth={2.25} />
          </span>
          <div>
            <h3 className="font-display text-[16.5px] font-semibold text-ink">{category.label}</h3>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[14px] leading-relaxed text-ink/75">{category.description}</p>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-md bg-paperDim px-3.5 py-3">
        <span className="font-mono text-[15px] font-medium text-ink">{category.contact}</span>
        {category.contact.match(/^\d+$/) && (
          <a
            href={`tel:${category.contact}`}
            className="rounded-sm bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-paper hover:bg-inkSoft"
          >
            Call
          </a>
        )}
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-slate">{category.note}</p>

      <div className="mt-3">
        <TrustTag level={category.contactTrust} />
      </div>
    </div>
  )
}
