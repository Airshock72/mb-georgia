export type ServiceId =
  | 'wash' | 'styling' | 'extensions'
  | 'browShaping' | 'threading' | 'lashes'
  | 'manicure' | 'pedicure'
  | 'makeup'
  | 'waxing' | 'laser'

export type ServiceGroupId = 'hair' | 'browsLashes' | 'nails' | 'makeup' | 'hairRemoval'

export interface Service {
  id: ServiceId
  /** Lowest price in GEL. SAMPLE VALUES for the demo: replace with the salon's price list before going live. */
  priceFrom: number
  perArea?: boolean
}

export interface ServiceGroup {
  id: ServiceGroupId
  services: Array<Service>
}

export const serviceGroups: Array<ServiceGroup> = [
  {
    id: 'hair',
    services: [
      { id: 'wash', priceFrom: 15 },
      { id: 'styling', priceFrom: 40 },
      { id: 'extensions', priceFrom: 300 }
    ]
  },
  {
    id: 'browsLashes',
    services: [
      { id: 'browShaping', priceFrom: 20 },
      { id: 'threading', priceFrom: 15 },
      { id: 'lashes', priceFrom: 80 }
    ]
  },
  {
    id: 'nails',
    services: [
      { id: 'manicure', priceFrom: 35 },
      { id: 'pedicure', priceFrom: 50 }
    ]
  },
  { id: 'makeup', services: [{ id: 'makeup', priceFrom: 100 }] },
  {
    id: 'hairRemoval',
    services: [
      { id: 'waxing', priceFrom: 15, perArea: true },
      { id: 'laser', priceFrom: 30, perArea: true }
    ]
  }
]
