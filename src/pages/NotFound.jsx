import { Compass } from 'lucide-react'
import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <section className="container-content max-w-xl py-20">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="This page doesn't exist. Head back to the homepage to plan your arrival or find help."
        actionLabel="Go to homepage"
        actionTo="/"
      />
    </section>
  )
}
