import TrustTag from './TrustTag'

export default function StepTimeline({ steps }) {
  return (
    <ol className="relative">
      {steps.map((step, i) => (
        <li key={step.id} className="relative flex gap-4 sm:gap-5">
          {/* Route line + gate marker */}
          <div className="flex flex-col items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-teal bg-paper text-[19px] sm:h-12 sm:w-12">
              {step.emoji}
            </div>
            {i < steps.length - 1 && (
              <div className="w-px flex-1 bg-gradient-to-b from-teal/50 to-teal/15" style={{ minHeight: '28px' }} />
            )}
          </div>

          {/* Content */}
          <div className={`flex-1 ${i < steps.length - 1 ? 'pb-8' : 'pb-1'}`}>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate">
                Step {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-1 font-display text-[19px] font-semibold text-ink sm:text-[21px]">
              {step.title}
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink/75">{step.explanation}</p>

            <div className="mt-3 rounded-md border border-line bg-paper px-4 py-3">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate">Action</p>
              <p className="mt-1 text-[14.5px] text-ink">{step.action}</p>
            </div>

            {step.note && (
              <div className="mt-3">
                <TrustTag level={step.noteTrust} customLabel={step.note} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
