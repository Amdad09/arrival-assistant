import { ArrowRight, CircleCheck, CircleAlert, CircleHelp } from 'lucide-react'
import Eyebrow from '../components/Eyebrow'
import Button from '../components/Button'

const PRINCIPLES = [
  {
    icon: CircleCheck,
    title: 'General guidance',
    body: 'Widely applicable practices for arriving somewhere new — not specific to any single source.',
  },
  {
    icon: CircleAlert,
    title: 'Approximate / verify before travel',
    body: 'A commonly reported range or figure. Treat it as a starting point, and confirm before relying on it.',
  },
  {
    icon: CircleHelp,
    title: 'Information unavailable',
    body: 'We don\'t have reliable data to show. We say so plainly instead of guessing.',
  },
]

export default function About() {
  return (
    <section className="container-content max-w-2xl py-12 sm:py-16">
      <Eyebrow>How it works</Eyebrow>
      <h1 className="mt-3 font-display text-[30px] font-semibold text-ink sm:text-[36px]">
        A focused tool, not a tourism guide.
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-ink/75">
        Arrival BD exists to answer one question: <em>I just landed in Bangladesh — what should I do next?</em>{' '}
        It's built for the first few hours after you land, not your whole trip.
      </p>

      <div className="mt-10">
        <h2 className="font-display text-[21px] font-semibold text-ink">What we do</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {[
            'Build a personalized step-by-step plan from your airport, arrival time, and destination.',
            'Explain your transport options with honest cost, time, and safety context.',
            'Put emergency and help information in one easy-to-find place.',
          ].map((t) => (
            <li key={t} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-[21px] font-semibold text-ink">What we don't do</h2>
        <p className="mt-3 text-[14.5px] leading-relaxed text-ink/75">
          We deliberately leave out hotel booking, flight booking, restaurant booking, a blog, or a full
          tourism marketplace. Adding those would dilute the one job this tool is meant to do well.
        </p>
      </div>

      <div className="mt-12 rounded-lg border border-line bg-paperDim p-6 sm:p-7">
        <h2 className="font-display text-[21px] font-semibold text-ink">How we label information</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/70">
          Trust is the most important part of this product. Every factual claim carries one of three labels:
        </p>
        <div className="mt-5 flex flex-col gap-4">
          {PRINCIPLES.map((p) => (
            <div key={p.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper text-teal">
                <p.icon size={16} strokeWidth={2.25} />
              </span>
              <div>
                <p className="text-[14.5px] font-semibold text-ink">{p.title}</p>
                <p className="text-[13.5px] leading-relaxed text-slate">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[13px] leading-relaxed text-slate">
          Travel information can change. Always verify important details before making decisions.
        </p>
      </div>

      <Button to="/plan" variant="primary" size="lg" className="mt-10" icon={ArrowRight}>
        Plan my arrival
      </Button>
    </section>
  )
}
