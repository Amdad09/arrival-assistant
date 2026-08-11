import { Info } from 'lucide-react'

export default function Disclaimer({ className = '' }) {
  return (
    <div className={`flex items-start gap-3 rounded-md border border-line bg-paperDim px-4 py-3.5 ${className}`}>
      <Info size={17} strokeWidth={2.25} className="mt-0.5 shrink-0 text-slate" />
      <p className="text-[13.5px] leading-relaxed text-slate">
        Travel information can change. Always verify important details before making decisions.
      </p>
    </div>
  )
}
