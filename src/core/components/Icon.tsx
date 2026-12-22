const PATHS = {
  person: 'M10 10a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7ZM3.5 17.5c0-3 2.9-5 6.5-5s6.5 2 6.5 5',
  phone: 'M4 2.5h3l1.5 4L6.5 8a11 11 0 0 0 5.5 5.5l1.5-2l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5A14 14 0 0 1 2.5 4.1A1.5 1.5 0 0 1 4 2.5Z',
  mobile: 'M6.5 2h7A1.5 1.5 0 0 1 15 3.5v13a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 16.5v-13A1.5 1.5 0 0 1 6.5 2ZM9 15.2h2',
  mail: 'M2.5 4.5h15v11h-15ZM2.5 5l7.5 6l7.5-6',
  facebook: 'M13.5 2.5h-2A3.5 3.5 0 0 0 8 6v2.5H5.5v3H8v6h3v-6h2.3l.7-3h-3V6.3c0-.5.3-.8.8-.8h1.7Z',
  sparkle: 'M10 2.5l1.9 5.6l5.6 1.9l-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9Z',
  calendar: 'M3 4.5h14v13H3ZM3 8.5h14M6.5 2.5v4M13.5 2.5v4',
  clock: 'M10 17.5a7.5 7.5 0 1 0 0-15a7.5 7.5 0 0 0 0 15ZM10 5.5V10l3 2',
  comment: 'M3 3.5h14v10H9l-4 3.5v-3.5H3Z',
  close: 'M5 5l10 10M15 5L5 15'
} as const

export type IconName = keyof typeof PATHS

const Icon = ({ name, className = '' }: { name: IconName; className?: string }) => (
  <svg viewBox='0 0 20 20' fill='none' aria-hidden='true' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' className={className}>
    <path d={PATHS[name]} />
  </svg>
)

export default Icon
