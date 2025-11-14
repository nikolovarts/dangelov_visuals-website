export type Project = {
  id: string
  title: string
  role: string
  description: string
  year: string
  imageUrl: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'lighthouse',
    title: 'Lighthouse Reveries',
    role: 'Director of Photography',
    description:
      'Moody coastal short that blends analog grain with modern LED rigs to capture loneliness and light.',
    year: '2025',
    imageUrl:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    tags: ['Arri Alexa 35', 'Cooke Anamorphic', 'DaVinci'],
  },
  {
    id: 'pulse',
    title: 'Pulse of the City',
    role: 'Cinematographer',
    description:
      'Neon-soaked fashion film shot across Sofia and Lisbon with practical lighting and drone inserts.',
    year: '2024',
    imageUrl:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    tags: ['Sony FX6', 'Atlas Orion', 'Aerial'],
  },
  {
    id: 'solstice',
    title: 'Solstice Bloom',
    role: '2nd Unit DP',
    description:
      'Feature vignette focusing on natural light transitions, pairing diffused mids with macro botanicals.',
    year: '2024',
    imageUrl:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    tags: ['RED Komodo', 'Macro', 'HDR10'],
  },
  {
    id: 'fragments',
    title: 'Fragments of Quiet',
    role: 'Director / DP',
    description:
      'Intimate documentary portrait capturing artisans at dawn, relying on handheld glass and vérité pacing.',
    year: '2023',
    imageUrl:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Super 16mm', 'Handheld', 'Grain'],
  },
]


