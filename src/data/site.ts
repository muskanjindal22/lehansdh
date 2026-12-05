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
    'Vogue',
    'Vanity Fair',
    'The New York Times Style',
    'Travel + Leisure',
    'Architectural Digest',
  ],
  books: [
    {
      title: 'These Hamptons',
      year: 2013,
      url: 'https://www.amazon.com/These-Hamptons-Phillip-Andrew-Lehans/dp/0764343319/',
      blurb:
        'A large-format study of the Hamptons’ beaches and communities across the seasons.',
    },
    {
      title: 'Village Beaches',
      year: 2023,
      url: 'https://www.amazon.com/Village-Beaches-Pinhole-Photography-Hampton/dp/0764365835/',
      blurb:
        'Pinhole photographs of the East Hampton coastline, and his most personal book.',
    },
  ],
} as const;

export const services = [
  {
    type: 'commission',
    title: 'Commissioned photography',
    body: 'Events, weddings, products, commercial, real estate, architecture, art and design.',
    from: '$1,100',
  },
  {
    type: 'portrait',
    title: 'Portrait sessions',
    body: 'Individual and group portraits on film or digital, in the studio or on location, with archival prints.',
    from: '$1,200',
  },
  {
    type: 'print',
    title: 'Fine art prints',
    body: 'Open and limited editions, numbered and signed, from 12×18″ up to 10′ wide on archival paper.',
    from: '$1,500',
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
