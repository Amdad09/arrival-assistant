import { Wifi, Wallet, MapPinned, LifeBuoy, ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import Eyebrow from '../components/Eyebrow'

const BENEFITS = [
  {
    icon: MapPinned,
    title: 'Arrive with confidence',
    body: 'A step-by-step plan built around your airport, arrival time, and destination — not a generic checklist.',
  },
  {
    icon: Wifi,
    title: 'Find your way',
    body: 'Clear guidance on getting connected, getting cash, and choosing transportation without guesswork.',
  },
  {
    icon: LifeBuoy,
    title: 'Know where to get help',
    body: 'One place for emergency numbers, embassy help, and what to do if something goes wrong.',
  },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Tell us when and where you arrive', body: 'Your airport, date, time, and destination.' },
  { step: '02', title: 'Get your personalized arrival plan', body: 'A clear sequence built for your first few hours.' },
  { step: '03', title: 'Follow the steps', body: 'Connectivity, cash, transport, and arrival — in order.' },
]

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(#F5F6F4 1px, transparent 1px), linear-gradient(90deg, #F5F6F4 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="container-content relative py-20 sm:py-28">
          <Eyebrow light>Arrival BD · First-hours guidance</Eyebrow>
          <h1 className="mt-4 max-w-2xl font-display text-[38px] font-semibold leading-[1.08] text-paper sm:text-[54px]">
            Your first few hours in Bangladesh, made easier.
          </h1>
          <p className="mt-5 max-w-lg text-[16.5px] leading-relaxed text-paper/70 sm:text-[18px]">
            Get a simple, personalized plan for arriving, getting connected, finding your way, and getting
            help when you need it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/plan" variant="amber" size="lg" icon={ArrowRight}>
              Plan my arrival
            </Button>
            <Button to="/about" variant="outlineLight" size="lg">
              How it works
            </Button>
          </div>

          {/* Flight-board style status strip */}
          <div className="mt-14 flex max-w-xl flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-6 font-mono text-[12.5px] text-paper/60 sm:mt-16">
            <span>DAC · CGP · ZYL</span>
            <span className="text-amber-light">STATUS · READY TO PLAN</span>
            <span>NO ACCOUNT NEEDED</span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-content py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-lg border border-line bg-paper p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/[0.08] text-teal">
                <b.icon size={20} strokeWidth={2.25} />
              </span>
              <h3 className="mt-4 font-display text-[18px] font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink/70">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line bg-paperDim py-16 sm:py-20">
        <div className="container-content">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 max-w-md font-display text-[28px] font-semibold text-ink sm:text-[32px]">
            Three steps to a calmer arrival
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {HOW_IT_WORKS.map((s, i) => (
              <div key={s.step} className="relative">
                <span className="font-mono text-[13px] text-amber-dark">{s.step}</span>
                <h3 className="mt-2 font-display text-[18px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/70">{s.body}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="mt-6 hidden h-px w-full bg-line sm:block" />
                )}
              </div>
            ))}
          </div>

          <Button to="/plan" variant="primary" size="md" className="mt-10" icon={ArrowRight}>
            Plan my arrival
          </Button>
        </div>
      </section>

      {/* Trust strip */}
      <section className="container-content py-14 sm:py-16">
        <div className="flex flex-col items-start gap-4 rounded-lg border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber/[0.15] text-amber-dark">
              <Wallet size={18} strokeWidth={2.25} />
            </span>
            <p className="text-[14.5px] leading-relaxed text-ink/80">
              We label every piece of factual guidance as verified, approximate, or unavailable — never guessed.
            </p>
          </div>
          <Button to="/about" variant="ghost" size="sm">
            Read our approach
          </Button>
        </div>
      </section>
    </>
  )
}
