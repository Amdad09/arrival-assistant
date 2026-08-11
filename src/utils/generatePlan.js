import { STEP_TEMPLATES } from '../data/arrivalSteps'
import { getAirportById } from '../data/airports'

/**
 * Builds a personalized plan object from planner form input.
 * This does not fabricate factual data — it slots the traveler's own
 * inputs into general, source-labeled guidance.
 */
export function generatePlan({ airportId, date, time, destination, duration, notes }) {
  const airport = getAirportById(airportId)

  const steps = STEP_TEMPLATES.map((step) => ({ ...step }))

  return {
    airport,
    date,
    time,
    destination: destination?.trim() || 'your destination',
    duration: duration || null,
    notes: notes?.trim() || '',
    steps,
    generatedAt: new Date().toISOString(),
  }
}

export function isNightArrival(time) {
  if (!time) return false
  const [h] = time.split(':').map(Number)
  return h >= 21 || h < 5
}
