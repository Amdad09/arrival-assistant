// Trust levels used across the app for factual claims.
// 'approximate' = commonly reported range, not guaranteed, verify before travel
// 'unavailable' = we do not have reliable data to show
export const TRUST = {
  APPROXIMATE: 'approximate',
  UNAVAILABLE: 'unavailable',
  GENERAL: 'general',
}

export const TRANSPORT_OPTIONS = [
  {
    id: 'ride-share',
    name: 'Ride-sharing app',
    tagline: 'Book from your phone, price shown up front',
    costRange: '৳400 – ৳900 to central Dhaka',
    costTrust: TRUST.APPROXIMATE,
    travelTime: '45–90 min (traffic-dependent)',
    timeTrust: TRUST.APPROXIMATE,
    convenience: 'High',
    convenienceNote: 'No haggling, fare is shown before you confirm the ride.',
    safetyNotes: [
      'Match the car model, color, and plate number shown in the app before boarding.',
      'Confirm the driver\'s name matches the app before getting in.',
      'Share your trip status with someone if the app supports it.',
    ],
    beforeEntering: [
      'Check the license plate against the app screen',
      'Confirm the destination with the driver out loud',
    ],
    payment: 'Usually card-on-file or cash, shown in the app before booking.',
    source: 'General practice for ride-hailing apps',
    sourceTrust: TRUST.GENERAL,
  },
  {
    id: 'prepaid-taxi',
    name: 'Airport prepaid taxi counter',
    tagline: 'Fixed-rate counter inside the arrivals hall',
    costRange: 'Information unavailable',
    costTrust: TRUST.UNAVAILABLE,
    travelTime: '45–90 min (traffic-dependent)',
    timeTrust: TRUST.APPROXIMATE,
    convenience: 'Medium-High',
    convenienceNote: 'Fixed pricing avoids negotiation, but counter availability varies by terminal and time of day.',
    safetyNotes: [
      'Only use counters clearly marked as official airport counters.',
      'Get a printed receipt or slip before walking to the vehicle.',
      'Confirm the destination and price on the slip match what you agreed.',
    ],
    beforeEntering: [
      'Ask to see the receipt/slip with vehicle number',
      'Check the vehicle number matches your slip',
    ],
    payment: 'Typically cash, paid at the counter, not to the driver directly.',
    source: 'Information unavailable — verify at the airport information desk on arrival',
    sourceTrust: TRUST.UNAVAILABLE,
  },
  {
    id: 'private-car',
    name: 'Pre-arranged private car / hotel pickup',
    tagline: 'Booked in advance through your hotel or a trusted operator',
    costRange: 'Approximate / verify before travel',
    costTrust: TRUST.APPROXIMATE,
    travelTime: '45–90 min (traffic-dependent)',
    timeTrust: TRUST.APPROXIMATE,
    convenience: 'High',
    convenienceNote: 'A driver typically waits with a name sign at arrivals — low effort, but usually costs more.',
    safetyNotes: [
      'Confirm the driver holds a sign with your name, not just any sign.',
      'Verify the booking confirmation (name, price, vehicle) before you fly, if possible.',
      'Ask your hotel for the driver\'s name and expected vehicle in advance.',
    ],
    beforeEntering: [
      'Confirm your name on the sign',
      'Confirm the price matches what was agreed when booking',
    ],
    payment: 'Often prepaid or paid on arrival at the hotel — confirm which when booking.',
    source: 'General practice for pre-arranged transfers',
    sourceTrust: TRUST.GENERAL,
  },
  {
    id: 'public-bus',
    name: 'Airport bus / public transit',
    tagline: 'Lowest cost, but least foreigner-friendly on arrival',
    costRange: 'Information unavailable',
    costTrust: TRUST.UNAVAILABLE,
    travelTime: 'Information unavailable',
    timeTrust: TRUST.UNAVAILABLE,
    convenience: 'Low for first-time visitors',
    convenienceNote: 'Signage is limited in English and routes can be hard to follow with luggage. Better suited to a later, more confident visit.',
    safetyNotes: [
      'Keep bags in view at all times in crowded stops.',
      'Not recommended for a first arrival, especially at night or with heavy luggage.',
    ],
    beforeEntering: [
      'Confirm the route number and direction with airport staff',
    ],
    payment: 'Typically cash, small denominations.',
    source: 'Information unavailable — verify locally',
    sourceTrust: TRUST.UNAVAILABLE,
  },
]
