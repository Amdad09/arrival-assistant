import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { NAV_LINKS, SITE_NAME } from '../constants/nav'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paperDim">
      <div className="container-content py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Link to="/" className="flex items-center gap-2 font-display text-[17px] font-semibold text-ink">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-amber">
                <Compass size={15} strokeWidth={2.25} />
              </span>
              {SITE_NAME}
            </Link>
            <p className="mt-3 text-[13.5px] leading-relaxed text-slate">
              A focused arrival companion for first-time visitors to Bangladesh — not a tourism guide.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate">Navigate</p>
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-[14px] text-ink/70 hover:text-teal">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-md border border-line bg-paper px-4 py-3.5">
          <p className="text-[13px] leading-relaxed text-slate">
            Travel information can change. Always verify important details — prices, contact numbers, and
            transport options — before making decisions.
          </p>
        </div>

        <p className="mt-6 text-[12.5px] text-slate/80">
          © {new Date().getFullYear()} {SITE_NAME}. Built for first-time visitors, not as an official
          government resource.
        </p>
      </div>
    </footer>
  )
}
