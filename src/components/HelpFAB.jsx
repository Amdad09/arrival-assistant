import { Link, useLocation } from 'react-router-dom'
import { LifeBuoy } from 'lucide-react'

export default function HelpFAB() {
  const location = useLocation()
  if (location.pathname === '/help') return null

  return (
    <Link
      to="/help"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-alert px-4 py-3.5 text-[14px] font-semibold text-paper shadow-raised transition-transform hover:scale-[1.03] sm:bottom-7 sm:right-7"
      aria-label="I need help — go to Emergency and Help Center"
    >
      <LifeBuoy size={18} strokeWidth={2.25} />
      I need help
    </Link>
  )
}
