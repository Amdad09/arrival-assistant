import Eyebrow from '../components/Eyebrow'
import TransportCard from '../components/TransportCard'
import Disclaimer from '../components/Disclaimer'
import { TRANSPORT_OPTIONS } from '../data/transportOptions'

export default function TransportGuide() {
  return (
    <section className="container-content max-w-3xl py-12 sm:py-16">
      <Eyebrow>Transport guide</Eyebrow>
      <h1 className="mt-3 font-display text-[30px] font-semibold text-ink sm:text-[36px]">
        Getting from the airport to your destination
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">
        Compare your options below. Prices and timing vary by traffic, season, and demand — treat every figure
        as a starting point, not a guarantee.
      </p>

      <Disclaimer className="mt-6" />

      <div className="mt-8 flex flex-col gap-6">
        {TRANSPORT_OPTIONS.map((option) => (
          <TransportCard key={option.id} option={option} />
        ))}
      </div>
    </section>
  )
}
