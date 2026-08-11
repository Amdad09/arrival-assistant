import { ShieldCheck, Clock, Wallet, CircleCheck } from 'lucide-react'
import TrustTag from './TrustTag'

export default function TransportCard({ option }) {
  return (
    <div className="rounded-lg border border-line bg-paper shadow-card">
      <div className="border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-[19px] font-semibold text-ink sm:text-[21px]">{option.name}</h3>
            <p className="mt-1 text-[13.5px] text-slate">{option.tagline}</p>
          </div>
          <span className="rounded-sm bg-teal/[0.08] px-2.5 py-1 text-[12px] font-mono text-teal">
            {option.convenience} convenience
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 px-5 py-5 sm:grid-cols-2 sm:px-6">
        <div className="flex items-start gap-3">
          <Wallet size={18} strokeWidth={2.25} className="mt-0.5 shrink-0 text-slate" />
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate">Approx. cost</p>
            <p className="mt-0.5 text-[14.5px] text-ink">{option.costRange}</p>
            <TrustTag level={option.costTrust} className="mt-1.5" />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock size={18} strokeWidth={2.25} className="mt-0.5 shrink-0 text-slate" />
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate">Travel time</p>
            <p className="mt-0.5 text-[14.5px] text-ink">{option.travelTime}</p>
            <TrustTag level={option.timeTrust} className="mt-1.5" />
          </div>
        </div>
      </div>

      <div className="border-t border-line px-5 py-5 sm:px-6">
        <p className="text-[14px] leading-relaxed text-ink/75">{option.convenienceNote}</p>
      </div>

      <div className="border-t border-line px-5 py-5 sm:px-6">
        <div className="flex items-center gap-2 text-ink">
          <ShieldCheck size={17} strokeWidth={2.25} className="text-teal" />
          <p className="text-[13px] font-semibold uppercase tracking-wide text-ink/80">Safety notes</p>
        </div>
        <ul className="mt-2.5 flex flex-col gap-2">
          {option.safetyNotes.map((n, i) => (
            <li key={i} className="flex items-start gap-2 text-[14px] leading-relaxed text-ink/75">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate" />
              {n}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line bg-paperDim px-5 py-5 sm:px-6">
        <p className="text-[13px] font-semibold uppercase tracking-wide text-ink/80">Before you enter the vehicle</p>
        <ul className="mt-2.5 flex flex-col gap-2">
          {option.beforeEntering.map((n, i) => (
            <li key={i} className="flex items-start gap-2 text-[14px] leading-relaxed text-ink">
              <CircleCheck size={16} strokeWidth={2.25} className="mt-0.5 shrink-0 text-teal" />
              {n}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[13.5px] text-ink/70">
          <span className="font-semibold text-ink">Payment: </span>
          {option.payment}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <span className="text-[12.5px] text-slate">Source: {option.source}</span>
        <TrustTag level={option.sourceTrust} />
      </div>
    </div>
  )
}
