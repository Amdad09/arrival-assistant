import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Compass } from 'lucide-react'
import { NAV_LINKS, SITE_NAME } from '../constants/nav'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-content flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-[19px] font-semibold text-ink" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-amber">
            <Compass size={17} strokeWidth={2.25} />
          </span>
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3.5 py-2 text-[14.5px] font-medium transition-colors ${
                  isActive ? 'text-teal bg-teal/[0.08]' : 'text-ink/70 hover:text-ink hover:bg-ink/[0.04]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/plan"
            className="ml-2 rounded-md bg-teal px-4 py-2.5 text-[14.5px] font-semibold text-paper transition-colors hover:bg-teal-dark"
          >
            Plan my arrival
          </Link>
        </nav>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-md text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-5 pb-5 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-[15px] font-medium ${
                    isActive ? 'text-teal bg-teal/[0.08]' : 'text-ink/80'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/plan"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-teal px-4 py-3 text-center text-[15px] font-semibold text-paper"
            >
              Plan my arrival
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
