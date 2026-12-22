import type { Dictionary } from 'src/core/i18n/ka'

export const en: Dictionary = {
  seo: {
    home: {
      title: 'Beauty salon in Didube, Tbilisi | MB Aesthetics House',
      description: 'Hair, brows and lashes, nails, make-up and laser hair removal by Didube metro, at Tornike Eristavi St 13. Open every day, 10:00–20:00.'
    },
    services: {
      title: 'Services and prices | MB Aesthetics House, Didube, Tbilisi',
      description: 'Hair care, brows, lashes, manicure, pedicure, make-up, waxing and laser hair removal by Didube metro in Tbilisi. See prices and book a visit.'
    },
    notFound: {
      title: 'Page not found | MB Aesthetics House',
      description: 'This page does not exist. Go back to the MB Aesthetics House home page.'
    }
  },
  common: {
    book: 'Book a visit',
    call: 'Call',
    directions: 'Get directions',
    close: 'Close',
    backToTop: 'Back to top',
    from: 'from {{price}} ₾',
    fromPerArea: 'from {{price}} ₾ per area',
    samplePrices: 'Prices are samples for this demo only. They are not the salon’s real prices.',
    skip: 'Skip to main content',
    home: 'Home page'
  },
  nav: {
    label: 'Main navigation',
    services: 'Services',
    laser: 'Laser',
    house: 'The house',
    reviews: 'Reviews',
    visit: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Use dark theme',
    toLight: 'Use light theme',
    switchLanguage: 'ქართულ ენაზე გადართვა',
    languageChanged: 'The site is now in English'
  },
  hero: {
    title: 'MB Aesthetics House',
    text: 'Hair, brows and lashes, nails, make-up and laser hair removal in one place, by Didube metro.',
    hours: 'Open every day, 10:00–20:00'
  },
  services: {
    title: 'Services and prices',
    text: 'Choose one treatment, or plan several for the same visit.',
    more: 'See full descriptions and prices',
    pageText: 'What each service includes and what it costs. Choose one and book your visit.',
    back: 'Back to the home page'
  },
  groups: {
    hair: 'Hair',
    browsLashes: 'Brows and lashes',
    nails: 'Nails',
    makeup: 'Make-up',
    hairRemoval: 'Hair removal'
  },
  service: {
    wash: { name: 'Wash and conditioning', text: 'Hair and scalp wash, followed by a softening conditioner.' },
    styling: { name: 'Hairstyling', text: 'Styling for an ordinary day or a special one.' },
    extensions: { name: 'Hair extensions', text: 'Added length and volume. The price depends on length and quantity.' },
    browShaping: { name: 'Brow shaping', text: 'Finding and tidying the brow shape that suits your features.' },
    threading: { name: 'Threading', text: 'Removing unwanted brow and facial hair with a thread.' },
    lashes: { name: 'Lash extensions', text: 'The length and fullness you want, from natural to defined.' },
    manicure: { name: 'Manicure', text: 'Hand nail care, shaping and polish.' },
    pedicure: { name: 'Pedicure', text: 'Care for toenails and feet.' },
    makeup: { name: 'Make-up', text: 'Make-up for the day, the evening or a celebration.' },
    waxing: { name: 'Waxing', text: 'Hair removal with wax. The price is for one area.' },
    laser: { name: 'Laser hair removal', text: 'Hair removal with a four-wavelength laser. The price is for one area.' }
  },
  laser: {
    title: 'Laser hair removal with four wavelengths',
    text: 'The salon’s device works at 755, 808, 940 and 1064 nanometres. Each wavelength reaches a different depth, so the setting can be matched to your skin and hair.',
    book: 'Book laser',
    q1: 'How many sessions will I need?',
    a1: 'Usually several, because the laser works on hair in its growth phase. Your specialist will tell you the exact number.',
    q2: 'How do I prepare?',
    a2: 'Avoid tanning and waxing before your visit. The salon will confirm the other details when you book.',
    q3: 'Who should check first?',
    a3: 'If you are pregnant, have a skin condition or take medication, tell the specialist in advance and ask your doctor.'
  },
  house: {
    title: 'A house you will want to stay in',
    text: 'Wrought iron, warm walls, tall windows, and coffee while you wait.'
  },
  images: {
    facade: 'MB Aesthetics House facade with its sign and a balcony of flowers',
    salon: 'The salon floor with mirrors, wrought-iron stations and a round sofa',
    entrance: 'Glass entrance door with the MB emblem visible inside',
    laser: 'Laser hair removal device with a touch screen',
    manicure: 'Manicure corner with a polish shelf and decorative objects',
    window: 'Glass table by the window, looking out at a plane tree',
    emblem: 'The gold MB emblem on a stone wall',
    coffee: 'A cup of coffee with MB written in the foam'
  },
  reviews: {
    title: 'What guests write',
    source: 'Google review, 5 out of 5 stars',
    translated: 'Translated from Georgian',
    all: 'All reviews on Google Maps',
    text: {
      tebro: 'Ideal environment and wonderful service✨ I’m very happy❤️🎀 …',
      lika: 'Best service, best environment, best choice everything❤️',
      maia: 'Quality and trust ❤️👌 that’s MB'
    }
  },
  booking: {
    title: 'Book your visit',
    text: 'Fill in the fields and your request becomes a ready WhatsApp message. The salon will confirm the time.',
    name: 'Name',
    phone: 'Phone',
    service: 'Service',
    chooseService: 'Choose a service',
    date: 'Preferred day',
    time: 'Preferred time',
    chooseTime: 'Choose a time',
    comment: 'Comment (optional)',
    placeholders: {
      name: 'e.g. Nino',
      comment: 'e.g. a preferred specialist or a question'
    },
    submit: 'Continue in WhatsApp',
    fallback: 'WhatsApp did not open?',
    openWhatsApp: 'Open it with this link',
    orCall: 'or call:',
    errors: {
      name: 'Enter your name',
      phone: 'Enter a full phone number, for example 5XX XX XX XX',
      service: 'Choose a service',
      date: 'Choose today or a later day',
      time: 'Choose a time'
    },
    message: {
      greeting: 'Hello! I would like to book a visit.',
      comment: 'Comment'
    },
    demo: {
      title: 'This is a demo',
      text: 'This is a demo. In the full version, this message goes straight to the business’s WhatsApp.',
      preview: 'Your message'
    }
  },
  visit: {
    title: 'Visit us',
    address: 'Address',
    metro: 'Didube metro, upper exit',
    hours: 'Opening hours',
    everyDay: 'Every day',
    contact: 'Contact',
    map: 'MB Aesthetics House on the map',
    openMap: 'Open in Google Maps'
  },
  footer: {
    demo: 'This is a demo version of the website and is not the official website of the business.',
    credit: 'Website developed by Gela Lomidze'
  },
  notFound: {
    title: 'This page could not be found',
    text: 'The link may have changed. Go back to the home page or see the services.'
  }
}
