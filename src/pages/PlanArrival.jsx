import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'
import Button from '../components/Button'
import Eyebrow from '../components/Eyebrow'
import { AIRPORTS } from '../data/airports'
import { generatePlan } from '../utils/generatePlan'

const TOTAL_STEPS = 4

const initialForm = {
  airportId: '',
  date: '',
  time: '',
  destination: '',
  duration: '',
  notes: '',
}

export default function PlanArrival() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const validateStep = (n) => {
    const errs = {}
    if (n === 1 && !form.airportId) errs.airportId = 'Choose the airport you\'re arriving at.'
    if (n === 2) {
      if (!form.date) errs.date = 'Enter your arrival date.'
      if (!form.time) errs.time = 'Enter your arrival time.'
    }
    if (n === 3 && !form.destination.trim()) errs.destination = 'Tell us where you\'re headed.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => {
    if (!validateStep(step)) return
    if (step < TOTAL_STEPS) setStep(step + 1)
  }
  const back = () => setStep((s) => Math.max(1, s - 1))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateStep(3)) {
      setStep(3)
      return
    }
    const plan = generatePlan(form)
    navigate('/plan/result', { state: { plan } })
  }

  return (
    <section className="container-content max-w-2xl py-12 sm:py-16">
      <Eyebrow>Plan your arrival</Eyebrow>
      <h1 className="mt-3 font-display text-[30px] font-semibold text-ink sm:text-[36px]">
        A few details, then you're set.
      </h1>
      <p className="mt-2 text-[15px] text-ink/70">Takes under a minute. Nothing is saved or shared.</p>

      {/* Progress */}
      <div className="mt-8 flex items-center gap-2">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div key={i} className="flex flex-1 items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[12.5px] font-medium transition-colors ${
                i + 1 < step
                  ? 'bg-teal text-paper'
                  : i + 1 === step
                  ? 'border-2 border-teal text-teal'
                  : 'border border-line text-slate'
              }`}
            >
              {i + 1 < step ? <Check size={14} strokeWidth={3} /> : i + 1}
            </div>
            {i < TOTAL_STEPS - 1 && (
              <div className={`h-px flex-1 ${i + 1 < step ? 'bg-teal' : 'bg-line'}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-10 rounded-lg border border-line bg-paper p-6 shadow-card sm:p-8">
        {step === 1 && (
          <fieldset>
            <legend className="font-display text-[21px] font-semibold text-ink">
              What airport are you arriving at?
            </legend>
            <div className="mt-5 flex flex-col gap-3">
              {AIRPORTS.map((a) => (
                <label
                  key={a.id}
                  className={`flex cursor-pointer items-center justify-between rounded-md border px-4 py-3.5 transition-colors ${
                    form.airportId === a.id ? 'border-teal bg-teal/[0.06]' : 'border-line hover:border-ink/25'
                  }`}
                >
                  <span>
                    <span className="block text-[15px] font-medium text-ink">
                      {a.city} <span className="font-mono text-slate">({a.code})</span>
                    </span>
                    <span className="block text-[13px] text-slate">{a.name}</span>
                  </span>
                  <input
                    type="radio"
                    name="airport"
                    className="h-4 w-4 accent-teal"
                    checked={form.airportId === a.id}
                    onChange={() => update('airportId', a.id)}
                  />
                </label>
              ))}
            </div>
            {errors.airportId && <p className="mt-2 text-[13px] text-alert">{errors.airportId}</p>}
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="font-display text-[21px] font-semibold text-ink">When are you arriving?</legend>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className="mb-1.5 block text-[13.5px] font-medium text-ink/80">
                  Arrival date
                </label>
                <input
                  id="date"
                  type="date"
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                  className="w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal"
                />
                {errors.date && <p className="mt-1.5 text-[13px] text-alert">{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="time" className="mb-1.5 block text-[13.5px] font-medium text-ink/80">
                  Arrival time
                </label>
                <input
                  id="time"
                  type="time"
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                  className="w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal"
                />
                {errors.time && <p className="mt-1.5 text-[13px] text-alert">{errors.time}</p>}
              </div>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="font-display text-[21px] font-semibold text-ink">Where are you going?</legend>
            <div className="mt-5">
              <label htmlFor="destination" className="mb-1.5 block text-[13.5px] font-medium text-ink/80">
                Destination or hotel name
              </label>
              <input
                id="destination"
                type="text"
                placeholder="e.g. Pan Pacific Sonargaon, Dhaka"
                value={form.destination}
                onChange={(e) => update('destination', e.target.value)}
                className="w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal"
              />
              {errors.destination && <p className="mt-1.5 text-[13px] text-alert">{errors.destination}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="duration" className="mb-1.5 block text-[13.5px] font-medium text-ink/80">
                Trip duration <span className="text-slate">(optional)</span>
              </label>
              <input
                id="duration"
                type="text"
                placeholder="e.g. 5 days"
                value={form.duration}
                onChange={(e) => update('duration', e.target.value)}
                className="w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal"
              />
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <fieldset>
            <legend className="font-display text-[21px] font-semibold text-ink">
              Anything else we should know?
            </legend>
            <div className="mt-5">
              <label htmlFor="notes" className="mb-1.5 block text-[13.5px] font-medium text-ink/80">
                Notes <span className="text-slate">(optional)</span>
              </label>
              <textarea
                id="notes"
                rows={4}
                placeholder="e.g. traveling with young kids, arriving very late at night, first time abroad"
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
                className="w-full rounded-md border border-line bg-paper px-3.5 py-3 text-[15px] text-ink outline-none focus:border-teal"
              />
            </div>
          </fieldset>
        )}

        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 1 ? (
            <Button type="button" variant="ghost" onClick={back} icon={ArrowLeft}>
              Back
            </Button>
          ) : (
            <span />
          )}

          {step < TOTAL_STEPS ? (
            <Button type="button" variant="primary" onClick={next} icon={ArrowRight}>
              Continue
            </Button>
          ) : (
            <Button type="submit" variant="amber" icon={ArrowRight}>
              Get my arrival plan
            </Button>
          )}
        </div>
      </form>
    </section>
  )
}
