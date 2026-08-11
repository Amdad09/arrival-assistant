import { PhoneCall } from 'lucide-react'
import Eyebrow from '../components/Eyebrow'
import EmergencyCard from '../components/EmergencyCard'
import Disclaimer from '../components/Disclaimer'
import { EMERGENCY_CATEGORIES } from '../data/emergencyContacts'

export default function EmergencyHelp() {
  const priority = EMERGENCY_CATEGORIES.filter((c) => c.priority)
  const rest = EMERGENCY_CATEGORIES.filter((c) => !c.priority)

  return (
    <section className="container-content max-w-4xl py-12 sm:py-16">
      <Eyebrow>Emergency & help center</Eyebrow>
      <h1 className="mt-3 font-display text-[30px] font-semibold text-ink sm:text-[36px]">
        Help, one tap away.
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">
        Save this page or bookmark it before you land. If you're in immediate danger, call the national
        emergency line first.
      </p>

      <div className="mt-6 flex items-center gap-4 rounded-lg border border-alert/30 bg-alert/[0.06] px-5 py-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-alert/15 text-alert">
          <PhoneCall size={20} strokeWidth={2.25} />
        </span>
        <div>
          <p className="text-[13px] font-mono uppercase tracking-wider text-alert">In immediate danger</p>
          <a href="tel:999" className="font-display text-[24px] font-semibold text-ink hover:text-alert">
            Call 999
          </a>
        </div>
      </div>

      <div className="mt-10">
        <p className="mb-4 text-[13px] font-mono uppercase tracking-wider text-slate">Most urgent</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {priority.map((c) => (
            <EmergencyCard key={c.id} category={c} />
          ))}
        </div>
      </div>

      <div className="mt-10">
        <p className="mb-4 text-[13px] font-mono uppercase tracking-wider text-slate">More help</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c) => (
            <EmergencyCard key={c.id} category={c} />
          ))}
        </div>
      </div>

      <Disclaimer className="mt-10" />
    </section>
  )
}
