import { TRUST } from './transportOptions'

// Step templates used to build a personalized plan. Content is static/general
// guidance — the "personalization" fills in the traveler's own airport,
// destination, and timing, not fabricated facts.
export const STEP_TEMPLATES = [
  {
    id: 'connect',
    emoji: '📱',
    title: 'Get connected',
    action: 'Buy a local SIM or eSIM at the arrivals hall before you leave the airport.',
    explanation:
      'Having data and a local number makes everything after this easier — maps, ride-hailing apps, and staying reachable.',
    note: 'Compare official operator counters before buying; prices and packages vary.',
    noteTrust: TRUST.APPROXIMATE,
  },
  {
    id: 'cash',
    emoji: '💵',
    title: 'Get some Bangladeshi taka',
    action: 'Withdraw cash from an airport ATM or exchange a small amount at an official counter.',
    explanation:
      'Many small vendors and some transport options are cash-only. A modest amount covers you until you can find a better rate in the city.',
    note: 'Use bank-branded ATMs where possible and count cash before leaving the counter.',
    noteTrust: TRUST.GENERAL,
  },
  {
    id: 'transport',
    emoji: '🚕',
    title: 'Choose your transportation',
    action: 'Pick a ride option from the transport guide based on your comfort and budget.',
    explanation: 'Your options and what to expect from each are covered in detail in the transport guide.',
    note: 'Approximate / verify before travel — prices and availability change.',
    noteTrust: TRUST.APPROXIMATE,
  },
  {
    id: 'verify',
    emoji: '🔎',
    title: 'Verify your ride before boarding',
    action: 'Check the vehicle, plate number, and driver details match what you were shown or told.',
    explanation: 'This one habit prevents most transport-related problems for first-time visitors.',
    note: null,
    noteTrust: null,
  },
  {
    id: 'destination',
    emoji: '📍',
    title: 'Head to your destination',
    action: 'Share your destination address in writing (not just spoken) with your driver.',
    explanation: 'Written addresses avoid language mix-ups, especially outside the airport area.',
    note: null,
    noteTrust: null,
  },
  {
    id: 'arrive',
    emoji: '🏨',
    title: 'Arrive safely',
    action: 'Check in, get connected to WiFi, and take a moment to rest before your next steps.',
    explanation: 'You made it. The hardest part of a first arrival is almost always the first few hours.',
    note: null,
    noteTrust: null,
  },
]
