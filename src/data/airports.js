export const AIRPORTS = [
  {
    id: 'dac',
    code: 'DAC',
    name: 'Hazrat Shahjalal International Airport',
    city: 'Dhaka',
    isMain: true,
  },
  {
    id: 'cgp',
    code: 'CGP',
    name: 'Shah Amanat International Airport',
    city: 'Chattogram',
    isMain: false,
  },
  {
    id: 'zyl',
    code: 'ZYL',
    name: 'Osmani International Airport',
    city: 'Sylhet',
    isMain: false,
  },
]

export const getAirportById = (id) => AIRPORTS.find((a) => a.id === id)
