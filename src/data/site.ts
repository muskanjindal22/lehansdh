export const site = {
  name: 'Phillip Lehans',
  url: 'https://lehans.com',
  tagline: 'Multidisciplinary artist. New York, NY.',
  description:
    'Phillip Lehans is a New York photographer, artist, author and art advisor. Portraits, weddings, events, interiors, brands and limited-edition fine art prints.',
  // Open question: the old site lists both New York and Boston. Using New York for now.
  location: { city: 'New York', region: 'NY', country: 'US' },
  phone: { display: '508.353.0504', href: 'tel:+15083530504', e164: '+1-508-353-0504' },
  email: 'info@lehans.com',
  instagram: { handle: '@philliplehans', url: 'https://www.instagram.com/philliplehans/' },
  press: [
    'The New York Times Style',
    'Vogue',
    'Vanity Fair',
    'Travel + Leisure',
    'Architectural Digest',
  ],
  education: ['University of Massachusetts-Amherst', 'Hallmark Institute of Photography'],
  books: [
    {
      title: 'These Hamptons',
      year: 2013,
      url: 'https://www.amazon.com/These-Hamptons-Phillip-Andrew-Lehans/dp/0764343319/',
      blurb:
        'A large-format study of the Hamptons — its beaches, communities, and quieter corners — shot over several seasons. Part documentary archive, part love letter to a landscape in flux.',
    },
    {
      title: 'Village Beaches',
      year: 2023,
      url: 'https://www.amazon.com/Village-Beaches-Pinhole-Photography-Hampton/dp/0764365835/',
      blurb:
        'Lehans turns his lens to the East Hampton coastline — soft focus, pastel tide, and the particular stillness of a beach at the edge of summer. His most personal book to date.',
    },
  ],
  exhibitions: [
    {
      venue: 'Massachusetts State House',
      note: 'Selected works in photography, on view to the public as part of the state collection program.',
    },
    {
      venue: 'Worcester Art Museum',
      note: 'Group exhibition featuring fine art photography from the contemporary Massachusetts program.',
    },
    {
      venue: 'Guild Hall',
      note: 'East Hampton exhibition pairing large format prints with editorial documentary work.',
    },
  ],
} as const;

export const services = [
  {
    id: 'events',
    type: 'event',
    label: 'Events',
    short: 'Commissions',
    title: 'Commissioned photography.',
    from: '$1,100',
    summary: 'Wedding and events, products, commercial and architecture.',
    body: [
      'Wedding and event, product and commercial, real estate and architecture, art and design. Versatility and proficiency in the medium of photography.',
      'Documentary at heart, with editorial care for light, frame, and the quiet details a day deserves to keep.',
    ],
    list: ['Weddings and events.', 'Spaces and places.', 'E-Commerce and Social Media.', 'Commissioned art.'],
    button: 'Inquire about an event',
  },
  {
    id: 'portraits',
    type: 'portrait',
    label: 'Portraits',
    short: 'Portraits',
    title: 'Portrait Sessions',
    from: '$1,200',
    summary: 'Individual and group sessions on film or digital. Made to last a lifetime.',
    body: [
      'Individual and group portraits, available on film or digital. A good portrait earns its value slowly — made to hang in a home, a study, or a family archive for a lifetime.',
      'Sessions can take place in-studio or on location, with the option of medium-format film for prints that age gracefully.',
    ],
    list: ['Individual and group sessions', 'Film or digital capture', 'In-studio or on location', 'Archival print deliverables'],
    button: 'Book a portrait session',
  },
  {
    id: 'prints',
    type: 'print',
    label: 'Prints',
    short: 'Fine Art Prints',
    title: 'Fine Art Prints',
    from: '$1,500',
    summary: 'Open series and limited editions. From 12x18" up to 10 feet wide.',
    body: [
      "Open series and limited edition prints from Phillip's archive, available in sizes from 12x18 inches to ten feet wide. Each print is produced on archival paper and signed by hand.",
      'Larger scale pieces and bespoke editions are available by request for private collectors, institutions, and interior commissions.',
    ],
    list: ['Open and limited series', 'Limited editions — numbered and signed', 'Sizes 12x18" to 10\' wide', 'Archival paper, signed by hand'],
    button: 'Enquire about a print',
  },
] as const;

/** Values for the contact form's inquiry-type select (and ?type= links). */
export const inquiryTypes = [
  { value: 'event', label: 'Event photography' },
  { value: 'portrait', label: 'Portrait session' },
  { value: 'print', label: 'Fine art print' },
  { value: 'commission', label: 'Commission' },
  { value: 'other', label: 'Other' },
] as const;
