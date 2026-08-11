import { useLocation } from 'react-router-dom'
import { CalendarClock, MapPin, PlaneLanding } from 'lucide-react'
import Eyebrow from '../components/Eyebrow'
import Button from '../components/Button'
import StepTimeline from '../components/StepTimeline'
import Disclaimer from '../components/Disclaimer'
import EmptyState from '../components/EmptyState'
import { formatDate, formatTime } from '../utils/formatters'
import { isNightArrival } from '../utils/generatePlan'

export default function ArrivalPlanResult() {
  const location = useLocation()
  const plan = location.state?.plan

  if (!plan) {
    return (
      <section className="container-content max-w-xl py-16 sm:py-20">
        <EmptyState
          icon={PlaneLanding}
          title="No arrival plan yet"
          description="Your plan details aren't available — this can happen after a page refresh. Fill in the planner again to generate your steps."
          actionLabel="Plan my arrival"
          actionTo="/plan"
        />
      </section>
    )
  }

  const night = isNightArrival(plan.time)

  return (
    <section className="container-content max-w-2xl py-12 sm:py-16">
      <Eyebrow>Your arrival plan</Eyebrow>
      <h1 className="mt-3 font-display text-[30px] font-semibold text-ink sm:text-[36px]">
        Your arrival plan is ready.
      </h1>

      <div className="mt-6 flex flex-col gap-3 rounded-lg border border-line bg-paperDim p-5 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex items-center gap-2.5">
          <PlaneLanding size={17} strokeWidth={2.25} className="text-teal" />
          <span className="text-[14px] text-ink">
            {plan.airport?.city} <span className="font-mono text-slate">({plan.airport?.code})</span>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <CalendarClock size={17} strokeWidth={2.25} className="text-teal" />
          <span className="text-[14px] text-ink">
            {formatDate(plan.date)} · {formatTime(plan.time)}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <MapPin size={17} strokeWidth={2.25} className="text-teal" />
          <span className="text-[14px] text-ink">{plan.destination}</span>
        </div>
      </div>

      {night && (
        <div className="mt-4 rounded-md border border-amber/30 bg-amber/[0.1] px-4 py-3.5">
          <p className="text-[13.5px] leading-relaxed text-ink/80">
            <span className="font-semibold text-amber-dark">Late-night arrival: </span>
            fewer counters and staff may be available. Pre-arranged pickup or a ride-hailing app is usually the
            most reliable option at this hour.
          </p>
        </div>
      )}

      {plan.notes && (
        <div className="mt-4 rounded-md border border-line bg-paper px-4 py-3.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-slate">Your notes</p>
          <p className="mt-1 text-[14px] text-ink/80">{plan.notes}</p>
        </div>
      )}

      <div className="mt-10">
        <StepTimeline steps={plan.steps} />
      </div>

      <Disclaimer className="mt-2" />

      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/transport" variant="primary">
          See full transport guide
        </Button>
        <Button to="/help" variant="ghost">
          Emergency & help center
        </Button>
      </div>
    </section>
  )
}
