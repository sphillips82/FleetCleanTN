export interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationData {
  slug: string;
  cityName: string;
  region: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  localCustomerTypes: string[];
  localNotes: string;
  faqs: LocationFaq[];
  schemaDescription: string;
}

export const locations: LocationData[] = [
  {
    slug: 'nashville',
    cityName: 'Nashville',
    region: 'Davidson County',
    title: 'Fleet Washing Nashville TN | Mobile Commercial Fleet Cleaning | Fleet Clean TN',
    metaDescription:
      'Mobile fleet washing in Nashville, TN. Fleet Clean TN washes commercial trucks, trailers, vans and buses on-site at your Nashville-area facility. Free quote: (629) 209-9274.',
    h1: 'Fleet Washing Services in Nashville, TN',
    intro: [
      'Fleet Clean TN is a locally owned, owner-operated fleet washing service based in the Nashville area. We bring our washing equipment to your yard, depot, or job site anywhere in Nashville and the surrounding communities, so your fleet never loses route time traveling to a wash bay.',
      'Nashville runs on businesses that move things — distribution centers along the interstate corridors, delivery and service fleets working neighborhoods from Bellevue to Hermitage, and contractors staging equipment across the city. We keep those fleets clean with one-time washes or scheduled recurring programs built around your dispatch calendar.',
    ],
    localCustomerTypes: [
      'Distribution and logistics companies along the I-24, I-40 and I-65 corridors',
      'Delivery and courier fleets serving Nashville neighborhoods',
      'Contractors and trades with trucks staged across the city',
      'Passenger shuttle and charter operators',
      'Municipal and utility vehicle fleets',
    ],
    localNotes:
      'Because we are based in the Nashville area, scheduling is flexible — including early-morning and off-day washes so vehicles are ready when Monday routes start.',
    faqs: [
      {
        question: 'Do you wash fleets in Nashville?',
        answer:
          'Yes. Nashville is our home market. We provide on-site mobile fleet washing for commercial trucks, trailers, vans and buses throughout Nashville and the immediately surrounding communities.',
      },
      {
        question: 'Do you have a washing facility in Nashville, or do you come to us?',
        answer:
          'We come to you. Fleet Clean TN is a mobile service — we bring all washing equipment to your yard or facility. We do not operate a public wash facility or storefront.',
      },
      {
        question: 'What does fleet washing cost in Nashville?',
        answer:
          'Pricing depends on vehicle count, types, condition, and frequency. Every quote is free and customized — call (629) 209-9274 or submit the quote form to get pricing for your specific fleet.',
      },
      {
        question: 'Can you wash our fleet outside business hours?',
        answer:
          'Usually, yes. Many Nashville customers choose early-morning, evening, or weekend washing so vehicles are clean and ready when routes begin. We confirm timing during scheduling.',
      },
      {
        question: 'How do we start service?',
        answer:
          'Call (629) 209-9274 or use the quote request form on this website. We will discuss your fleet and schedule and provide a free customized quote.',
      },
    ],
    schemaDescription:
      'Mobile fleet washing in Nashville, TN. On-site commercial truck, trailer, van and bus washing by locally owned Fleet Clean TN.',
  },
  {
    slug: 'murfreesboro',
    cityName: 'Murfreesboro',
    region: 'Rutherford County',
    title: 'Fleet Washing Murfreesboro TN | Mobile Fleet Cleaning | Fleet Clean TN',
    metaDescription:
      'Mobile fleet washing in Murfreesboro, TN. Fleet Clean TN washes commercial trucks, trailers, vans and buses on-site at Murfreesboro-area facilities. Free quote: (629) 209-9274.',
    h1: 'Mobile Fleet Washing in Murfreesboro, TN',
    intro: [
      'Fleet Clean TN provides on-site mobile fleet washing in Murfreesboro and across Rutherford County. With I-24 and the growing distribution and logistics corridor running through the area, Murfreesboro businesses rely on fleet vehicles that are on the road every day — and we wash them at your lot so they stay that way.',
      'We serve Murfreesboro-area delivery fleets, contractors, bus operators, and service companies with one-time washing or recurring programs. As part of our regular Nashville-area service range, Murfreesboro customers get the same owner-operated attention and consistent scheduling as our home-market clients.',
    ],
    localCustomerTypes: [
      'Distribution and logistics fleets along the I-24 corridor',
      'Delivery and service fleets serving Rutherford County',
      'Contractors and builders working Murfreesboro-area job sites',
      'Passenger shuttle and bus operators',
      'Local government and utility fleets',
    ],
    localNotes:
      'Murfreesboro is a regular part of our service range from the Nashville area — recurring customers there are scheduled on the same consistent cycle as our Nashville clients.',
    faqs: [
      {
        question: 'Do you wash fleets in Murfreesboro?',
        answer:
          'Yes. Murfreesboro and the surrounding Rutherford County area are part of our regular Middle Tennessee service range. We wash commercial trucks, trailers, vans and buses on-site at your location.',
      },
      {
        question: 'Is there an extra charge for washing outside Nashville?',
        answer:
          'We do not publish location-based surcharges here — pricing is based on your fleet and washing frequency. Murfreesboro is a regular stop for us, not an out-of-area trip. Call (629) 209-9274 for a free customized quote.',
      },
      {
        question: 'Can you wash our fleet on a recurring schedule in Murfreesboro?',
        answer:
          'Yes. Weekly, bi-weekly, and monthly recurring programs are available for Murfreesboro-area fleets, scheduled around your operation.',
      },
      {
        question: 'What do you need on site to wash our vehicles?',
        answer:
          'We typically use your water source and may need access to electricity depending on the service. We confirm all site details during the quote so the first visit goes smoothly.',
      },
      {
        question: 'How do we request service in Murfreesboro?',
        answer:
          'Call (629) 209-9274 or submit the quote request form. We will review your fleet size, vehicle types, and schedule and provide a free customized quote.',
      },
    ],
    schemaDescription:
      'Mobile fleet washing in Murfreesboro, TN. On-site commercial truck, trailer, van and bus washing throughout Rutherford County.',
  },
  {
    slug: 'clarksville',
    cityName: 'Clarksville',
    region: 'Montgomery County',
    title: 'Fleet Washing Clarksville TN | Mobile Fleet Cleaning | Fleet Clean TN',
    metaDescription:
      'Mobile fleet washing in Clarksville, TN. Fleet Clean TN washes commercial trucks, trailers, vans and buses on-site at Clarksville-area facilities. Free quote: (629) 209-9274.',
    h1: 'Mobile Fleet Washing in Clarksville, TN',
    intro: [
      'Fleet Clean TN provides on-site mobile fleet washing in Clarksville and across Montgomery County. From the industrial and distribution operations near the I-24 corridor to local contractor and delivery fleets working the city, we bring the washing equipment to your lot so your vehicles never leave the yard for cleaning.',
      'Clarksville businesses choose us for the same reason our Nashville-area customers do: direct, owner-operated service, washing scheduled around your routes, and consistent results on every visit. One-time washes and recurring programs are both available for Clarksville-area fleets.',
    ],
    localCustomerTypes: [
      'Manufacturing and distribution fleets in the Clarksville area',
      'Delivery and courier fleets serving Montgomery County',
      'Contractors and trades working Clarksville job sites',
      'Passenger shuttle and bus operators',
      'Utility and municipal vehicle fleets',
    ],
    localNotes:
      'Clarksville is served as part of our established Middle Tennessee service range. Recurring customers there are scheduled on a consistent cycle we set with you during the quote.',
    faqs: [
      {
        question: 'Do you wash fleets in Clarksville?',
        answer:
          'Yes. Clarksville and the surrounding Montgomery County area are part of our Middle Tennessee service range. We wash commercial trucks, trailers, vans and buses on-site at your facility.',
      },
      {
        question: 'Are you based in Clarksville?',
        answer:
          'No — we are based in the Nashville area and serve Clarksville as part of our established service range. We are a mobile service, so we come to your lot with all washing equipment.',
      },
      {
        question: 'Can you support recurring washing for Clarksville fleets?',
        answer:
          'Yes. Weekly, bi-weekly, and monthly programs are available. We set the schedule with you during the quote so service is predictable and consistent.',
      },
      {
        question: 'What fleet types do you wash in Clarksville?',
        answer:
          'We wash straight trucks, box trucks, semi-trucks, commercial tractors, trailers, cargo and delivery vans, and commercial buses — all on-site at your location.',
      },
      {
        question: 'How do we get a quote for Clarksville fleet washing?',
        answer:
          'Call (629) 209-9274 or submit the quote request form on this website. We will discuss your fleet and schedule and provide a free customized quote.',
      },
    ],
    schemaDescription:
      'Mobile fleet washing in Clarksville, TN. On-site commercial truck, trailer, van and bus washing throughout Montgomery County.',
  },
];
