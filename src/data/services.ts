export interface ServiceFaq {
  question: string;
  answer: string;
  linkText?: string;
  linkTo?: string;
}

export interface ServiceData {
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  overview: string[];
  vehicleTypes: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: ServiceFaq[];
  schemaDescription: string;
}

export const services: ServiceData[] = [
  {
    slug: 'mobile-fleet-washing',
    navLabel: 'Mobile Fleet Washing',
    title: 'Mobile Fleet Washing Nashville TN | On-Site Fleet Cleaning | Fleet Clean TN',
    metaDescription:
      'On-site mobile fleet washing in Nashville and Middle Tennessee. Fleet Clean TN comes to your lot with all equipment, so your vehicles never leave the yard. Free quote: (629) 209-9274.',
    h1: 'Mobile Fleet Washing in Nashville & Middle Tennessee',
    overview: [
      'Fleet Clean TN is a mobile fleet washing service. We bring our washing equipment to your yard, depot, or job site, so your drivers and vehicles never lose billable hours traveling to a wash facility.',
      'We wash commercial fleets on-site across Nashville and the surrounding Middle Tennessee area. You schedule the service around your operation — overnight, off-days, or between routes — and we arrive with everything needed to get your fleet clean and back to work.',
    ],
    vehicleTypes: [
      'Semi-trucks and commercial tractors',
      'Box trucks and straight trucks',
      'Dry van and refrigerated trailers',
      'Delivery vans and service fleets',
      'Shuttle and commercial buses',
    ],
    benefits: [
      {
        title: 'No travel time to a wash facility',
        text: 'Your vehicles stay at your location. No routing trucks to a distant wash bay, no fuel burned on non-revenue trips, no drivers pulled off routes.',
      },
      {
        title: 'Scheduling around your operation',
        text: 'We work around your dispatch schedule. Many customers choose off-hours or weekend service so vehicles are clean and ready Monday morning.',
      },
      {
        title: 'One point of contact',
        text: 'You deal directly with the owner-operator who runs the service, not a call center. Quotes, scheduling, and service questions are handled quickly.',
      },
      {
        title: 'Consistent, professional appearance',
        text: 'Clean vehicles protect the brand your fleet presents to customers, and regular washing helps slow corrosion and paint damage from road grime.',
      },
    ],
    process: [
      {
        title: 'Request a free quote',
        text: 'Call (629) 209-9274 or use the quote form. Tell us your fleet size, vehicle types, and location, and we provide a customized quote.',
      },
      {
        title: 'Set your schedule',
        text: 'Choose one-time or recurring service. We confirm dates and timing that fit your operation.',
      },
      {
        title: 'We arrive on-site',
        text: 'Our crew comes to your location with all washing equipment. We use your water source and may need access to electricity, depending on the service.',
      },
      {
        title: 'Back on the road',
        text: 'Vehicles are washed at your site and ready for their next route with no travel or downtime in between.',
      },
    ],
    faqs: [
      {
        question: 'What is mobile fleet washing?',
        answer:
          'Mobile fleet washing means the washing service comes to your location instead of your vehicles traveling to a wash facility. Fleet Clean TN brings all washing equipment to your yard or depot in Nashville and surrounding areas, washing your commercial vehicles on-site.',
      },
      {
        question: 'Do you wash vehicles at customer locations?',
        answer:
          'Yes. All of our fleet washing is performed on-site at customer locations across Nashville and Middle Tennessee. We bring the equipment to you.',
      },
      {
        question: 'Do you need water and electricity on site?',
        answer:
          'We typically use the customer’s water source and may need access to electricity depending on the service. We confirm all site requirements with you before the first wash so there are no surprises.',
      },
      {
        question: 'How large a fleet do you work with?',
        answer:
          'We wash fleets of all sizes, from a handful of service vans up to large commercial operations. Fleet size and vehicle mix are worked into your quote.',
      },
      {
        question: 'Can fleet washing be scheduled outside normal operating hours?',
        answer:
          'Usually, yes. Many of our customers choose early-morning, evening, or weekend washing so vehicles are clean and ready when routes start. We confirm timing during scheduling to fit your operation.',
      },
      {
        question: 'What information do you need to provide a fleet washing quote?',
        answer:
          'Three things: roughly how many vehicles you run, the types of vehicles (trucks, trailers, vans, buses), and where they are parked. Call (629) 209-9274 or use the quote form and we will provide a free customized quote.',
      },
      {
        question: 'Does Fleet Clean TN serve Nashville, Murfreesboro and Clarksville?',
        answer:
          'Yes. Nashville is our home market, and Murfreesboro and Clarksville are part of our established Middle Tennessee service range, along with surrounding communities.',
        linkText: 'View our service areas',
        linkTo: '/service-areas/',
      },
      {
        question: 'How do I request a mobile fleet washing quote?',
        answer:
          'Call (629) 209-9274 or submit the quote request form on this website. We will discuss your fleet, schedule, and location and provide a free customized quote.',
      },
    ],
    schemaDescription:
      'On-site mobile fleet washing for commercial fleets in Nashville and Middle Tennessee. Fleet Clean TN washes trucks, trailers, vans and buses at customer locations.',
  },
  {
    slug: 'commercial-truck-washing',
    navLabel: 'Commercial Truck Washing',
    title: 'Commercial Truck Washing Nashville TN | Box Trucks & Semis | Fleet Clean TN',
    metaDescription:
      'Commercial truck washing in Nashville and Middle Tennessee. Fleet Clean TN washes straight trucks, box trucks, semi-trucks and commercial tractors on-site. Free quote: (629) 209-9274.',
    h1: 'Commercial Truck Washing in Nashville & Middle Tennessee',
    overview: [
      'Fleet Clean TN washes commercial trucks on-site for fleets of every size across Nashville and Middle Tennessee. We clean straight trucks, box trucks, semi-trucks, and commercial tractors — removing road film, diesel soot, bug buildup, and winter grime that ordinary rinsing leaves behind.',
      'Regular truck washing protects the investment you have in your equipment and keeps your brand looking professional on every job site and delivery route. We schedule washing around your dispatch so trucks are clean without losing route time.',
    ],
    vehicleTypes: [
      'Straight trucks and box trucks',
      'Semi-trucks and commercial tractors',
      'Day cabs and sleeper cabs',
      'Flatbeds and utility trucks',
      'Contractor and service bodies',
    ],
    benefits: [
      {
        title: 'Road film and grime removal',
        text: 'Commercial trucks collect diesel soot, road film, and bug buildup that a garden hose cannot touch. We wash the full exterior properly, including the areas that make trucks look oldest first.',
      },
      {
        title: 'Protect your equipment investment',
        text: 'Regular washing removes corrosive contaminants before they damage paint and finishes, helping trucks hold value longer.',
      },
      {
        title: 'Professional image on every route',
        text: 'A clean truck presents your company well at customer sites, on the highway, and at every delivery stop.',
      },
      {
        title: 'Washing that fits your schedule',
        text: 'One-time washes or scheduled programs. We coordinate timing so trucks are washed between routes or during off-hours.',
      },
    ],
    process: [
      {
        title: 'Request a quote',
        text: 'Call (629) 209-9274 or use our quote form. We ask about your truck count, vehicle types, and location.',
      },
      {
        title: 'Walk-through and pricing',
        text: 'We provide a customized per-vehicle or per-fleet quote based on your equipment and washing frequency.',
      },
      {
        title: 'On-site washing',
        text: 'We arrive at your yard with all washing equipment and clean your trucks on-site, using your water source and any needed power access.',
      },
      {
        title: 'Scheduled or as-needed repeats',
        text: 'Continue with one-time service or set a recurring schedule that keeps your trucks consistently clean.',
      },
    ],
    faqs: [
      {
        question: 'What types of commercial trucks do you wash?',
        answer:
          'We wash straight trucks, box trucks, semi-trucks, commercial tractors, flatbeds, and contractor or service vehicles throughout Nashville and Middle Tennessee.',
      },
      {
        question: 'Do you wash semi-trucks on-site?',
        answer:
          'Yes. We wash semi-trucks and commercial tractors at your yard or depot. Your tractors and trailers stay at your location instead of traveling to a wash facility.',
      },
      {
        question: 'Can you wash several trucks at once?',
        answer:
          'Yes. Fleet washing is our specialty. Whether you run a few trucks or a large fleet, we build a washing plan around your equipment and schedule.',
      },
      {
        question: 'How often should commercial trucks be washed?',
        answer:
          'It depends on mileage, road conditions, and how your brand presents on the road. Many operators choose weekly, bi-weekly, or monthly washing. We will recommend a frequency based on your operation during the quote.',
      },
      {
        question: 'How do I get a truck washing quote?',
        answer:
          'Call (629) 209-9274 or fill out the quote request form. Quotes are free and customized to your fleet.',
      },
    ],
    schemaDescription:
      'Commercial truck washing in Nashville and Middle Tennessee. On-site washing for straight trucks, box trucks, semi-trucks and commercial tractors.',
  },
  {
    slug: 'trailer-washing',
    navLabel: 'Trailer Washing',
    title: 'Trailer Washing Nashville TN | Dry Van & Reefer Exteriors | Fleet Clean TN',
    metaDescription:
      'Exterior trailer washing in Nashville and Middle Tennessee. Fleet Clean TN cleans dry van and refrigerated trailer exteriors on-site. Free quote: (629) 209-9274.',
    h1: 'Commercial Trailer Washing in Nashville & Middle Tennessee',
    overview: [
      'Fleet Clean TN provides exterior washing for commercial trailers across Nashville and Middle Tennessee. We clean dry van and refrigerated trailer exteriors on-site at your yard, removing road grime, brake dust, and the streaking that builds up on trailers running daily routes.',
      'Trailers are a rolling billboard for your company. Clean trailer exteriors keep your branding legible, help with lease return inspections, and make loaded or empty units easier to keep track of across your yard.',
    ],
    vehicleTypes: [
      'Dry van trailers',
      'Refrigerated (reefer) trailer exteriors',
      'Flatbed trailers',
      'Pup and short trailers',
      'Converter dollies',
    ],
    benefits: [
      {
        title: 'Exterior grime and road film removal',
        text: 'Trailers collect road film, brake dust, and exhaust staining across thousands of highway miles. We wash the full exterior — sides, front, rear, and landing gear areas.',
      },
      {
        title: 'Clean branding on the road',
        text: 'Your company name and graphics are only worth what the trailer shows. Washing keeps lettering readable and your image sharp.',
      },
      {
        title: 'Washed in your yard',
        text: 'No shuffling trailers to a wash facility. We wash trailer exteriors on-site at your location, including trailers sitting in storage rows.',
      },
      {
        title: 'Pairs with tractor washing',
        text: 'Wash tractors and trailers together in one visit for a complete, consistent look across your equipment.',
      },
    ],
    process: [
      {
        title: 'Request a quote',
        text: 'Call (629) 209-9274 or submit the quote form with your trailer count and types.',
      },
      {
        title: 'Confirm scope and schedule',
        text: 'We quote exterior washing for your trailers and set a date — one-time or recurring — that fits your yard schedule.',
      },
      {
        title: 'On-site exterior washing',
        text: 'We wash trailer exteriors at your location, including units parked in rows, using our washing equipment and your water source.',
      },
      {
        title: 'Ongoing programs',
        text: 'Many customers combine trailer washing with recurring fleet washing so all equipment stays consistently clean.',
      },
    ],
    faqs: [
      {
        question: 'Do you wash the inside of trailers?',
        answer:
          'Our trailer washing service covers the exterior of dry van and refrigerated trailers. Interior washouts are not part of our standard offering — contact us and we will tell you honestly whether we can help with your specific need.',
      },
      {
        question: 'Do you wash refrigerated trailer exteriors?',
        answer:
          'Yes. We wash the exteriors of refrigerated (reefer) trailers as well as dry vans, flatbeds, and other commercial trailer types on-site.',
      },
      {
        question: 'Can you wash trailers parked in storage rows?',
        answer:
          'Yes. Because we wash on-site at your location, we can handle trailers parked in rows and storage areas as part of the visit. We will review your yard layout when quoting.',
      },
      {
        question: 'Do you wash tractors and trailers together?',
        answer:
          'Yes, and most customers prefer it. Washing tractors and trailers in the same visit keeps the whole unit consistent and is the most efficient way to schedule.',
      },
      {
        question: 'How do I request trailer washing?',
        answer:
          'Call (629) 209-9274 or use the quote form on this website. We provide free customized quotes for trailer washing in Nashville and Middle Tennessee.',
      },
    ],
    schemaDescription:
      'Exterior commercial trailer washing in Nashville and Middle Tennessee. On-site washing for dry van and refrigerated trailer exteriors.',
  },
  {
    slug: 'bus-washing',
    navLabel: 'Bus Washing',
    title: 'Bus Washing Nashville TN | School & Commercial Bus Washing | Fleet Clean TN',
    metaDescription:
      'Bus washing in Nashville and Middle Tennessee. Fleet Clean TN washes school buses, shuttle buses, commercial buses and motorcoaches on-site. Free quote: (629) 209-9274.',
    h1: 'School & Commercial Bus Washing in Nashville & Middle Tennessee',
    overview: [
      'Fleet Clean TN washes buses on-site for commercial operators across Nashville and Middle Tennessee — shuttle buses, charter and commercial buses, motorcoaches, and school bus fleets. We bring the washing equipment to your lot, so buses are cleaned between runs without pulling units out of service for a trip to a wash bay.',
      'Buses are large, visible, and expensive. Regular exterior washing keeps windows clear, lettering readable, and finishes protected from road film and grime, whether you operate two shuttles or a full motorcoach fleet.',
    ],
    vehicleTypes: [
      'School buses',
      'Shuttle buses',
      'Charter and commercial buses',
      'Motorcoaches',
      'Church and organization buses',
    ],
    benefits: [
      {
        title: 'Washed at your lot',
        text: 'We wash buses on-site at your facility. No driving full-size buses across town to a wash bay or blocking bays for hours.',
      },
      {
        title: 'Clear windows, readable lettering',
        text: 'Regular washing keeps glass clean for operators and keeps route numbers, district or company lettering, and graphics easy to read.',
      },
      {
        title: 'Sized to your fleet',
        text: 'From a few shuttle buses to a full bus fleet, we build the washing schedule around your vehicle count and run times.',
      },
      {
        title: 'Recurring programs available',
        text: 'Bus fleets usually look best on a schedule. We offer recurring washing programs — weekly, bi-weekly, or monthly — based on your operation.',
      },
    ],
    process: [
      {
        title: 'Request a quote',
        text: 'Call (629) 209-9274 or submit the quote form with your bus count and types.',
      },
      {
        title: 'Site review and pricing',
        text: 'We confirm your lot layout, water access, and vehicle count, then provide a customized quote.',
      },
      {
        title: 'On-site washing',
        text: 'We wash your buses on-site at your lot on the agreed schedule, working around run times and storage rows.',
      },
      {
        title: 'Ongoing service',
        text: 'Continue on a recurring schedule or call us for one-time washes before inspections, events, or the start of a season.',
      },
    ],
    faqs: [
      {
        question: 'Do you wash school buses?',
        answer:
          'Yes, we wash school buses for operators in Nashville and Middle Tennessee. We are an independent washing service — we are not a school district contractor or a bus company, and we wash buses for any operator who requests service.',
      },
      {
        question: 'Can you wash motorcoaches and large buses?',
        answer:
          'Yes. We wash motorcoaches, charter buses, shuttle buses, and other commercial buses on-site. Full-size buses and coaches are a normal part of our commercial fleet work.',
      },
      {
        question: 'Where does the washing take place?',
        answer:
          'At your lot or facility. We bring all washing equipment to your location, use your water source, and wash buses where they are parked.',
      },
      {
        question: 'Do you offer scheduled bus washing?',
        answer:
          'Yes. Recurring programs — weekly, bi-weekly, or monthly — are available and are the most common choice for bus fleets. We set the frequency around your routes and schedule.',
      },
      {
        question: 'How do I get a bus washing quote?',
        answer:
          'Call (629) 209-9274 or complete the quote request form on this website. Quotes are free and based on your fleet size and location.',
      },
    ],
    schemaDescription:
      'Bus washing in Nashville and Middle Tennessee. On-site exterior washing for school buses, shuttle buses, commercial buses and motorcoaches.',
  },
  {
    slug: 'recurring-fleet-washing',
    navLabel: 'Recurring Fleet Washing',
    title: 'Recurring Fleet Washing Programs | Nashville TN | Fleet Clean TN',
    metaDescription:
      'Scheduled fleet washing programs in Nashville and Middle Tennessee. Weekly, bi-weekly or monthly on-site washing that keeps your fleet consistently clean. Free quote: (629) 209-9274.',
    h1: 'Recurring Fleet Washing Programs in Nashville & Middle Tennessee',
    overview: [
      'One wash makes a fleet look good for a week. A schedule keeps it looking good all year. Fleet Clean TN provides recurring fleet washing programs across Nashville and Middle Tennessee — on-site, on a set schedule, with the same standard of work every visit.',
      'We build the program around your fleet: how many vehicles you run, what they are, where they park, and how often they need washing. Most customers choose weekly, bi-weekly, or monthly service, and we handle the rest — you always know when we are coming, and your fleet stays consistently presentable.',
    ],
    vehicleTypes: [
      'Mixed truck and trailer fleets',
      'Delivery and distribution fleets',
      'Service and contractor fleets',
      'Passenger bus and shuttle fleets',
      'Municipal and utility fleets',
    ],
    benefits: [
      {
        title: 'Consistent appearance, every week',
        text: 'A fixed schedule means no fleet that looks great one month and neglected the next. Your vehicles present the same professional image in January as in July.',
      },
      {
        title: 'Easier budgeting',
        text: 'Recurring service on a set frequency means predictable washing costs instead of one-off cleanups when the fleet looks bad.',
      },
      {
        title: 'Washing built into operations',
        text: 'We coordinate the schedule with your dispatch or operations team, so washing happens between routes and off-hours instead of competing with them.',
      },
      {
        title: 'Fewer big-cleanup surprises',
        text: 'Regular washing keeps grime from building to the point where it damages finishes or takes extra work to remove.',
      },
    ],
    process: [
      {
        title: 'Request a free quote',
        text: 'Call (629) 209-9274 or use the quote form. We discuss fleet size, vehicle types, and how often you want service.',
      },
      {
        title: 'Choose your frequency',
        text: 'Weekly, bi-weekly, or monthly — we recommend a frequency based on your mileage and how your fleet presents, and you set the schedule.',
      },
      {
        title: 'We show up, every cycle',
        text: 'On your scheduled visits we arrive on-site with all equipment and wash your fleet. Same crew, same standard, every time.',
      },
      {
        title: 'Adjust as you grow',
        text: 'Fleets change. Adding vehicles, changing frequency, or adjusting the schedule is a conversation, not a contract negotiation.',
      },
    ],
    faqs: [
      {
        question: 'What washing frequencies do you offer?',
        answer:
          'Weekly, bi-weekly, and monthly recurring programs are available. We recommend a frequency during the quote based on your fleet size, mileage, and appearance goals.',
      },
      {
        question: 'Is there a long-term contract required?',
        answer:
          'We do not publish standard contract terms here — we keep arrangements simple and discuss the details directly with you during the quote. Call (629) 209-9274 to talk through how we set up recurring service.',
      },
      {
        question: 'Can I change my schedule later?',
        answer:
          'Yes. Fleets grow and routes change. If your vehicle count or washing needs change, we adjust the program and the pricing to match.',
      },
      {
        question: 'Is recurring washing cheaper than one-time service?',
        answer:
          'Recurring programs are typically priced favorably compared to one-time washes because scheduling is predictable for both of us. Exact pricing depends on your fleet, so request a free quote for your specific situation.',
      },
      {
        question: 'How do I start a recurring fleet washing program?',
        answer:
          'Call (629) 209-9274 or submit the quote request form. We will review your fleet and schedule and provide a free customized quote for a recurring program.',
      },
    ],
    schemaDescription:
      'Recurring fleet washing programs in Nashville and Middle Tennessee. Scheduled weekly, bi-weekly and monthly on-site fleet washing.',
  },
  {
    slug: 'wastewater-reclaim',
    navLabel: 'Wastewater Reclaim',
    title: 'Fleet Washing Wastewater Reclaim | Nashville TN | Fleet Clean TN',
    metaDescription:
      'Responsible wash-water management for fleet washing in Nashville and Middle Tennessee. Fleet Clean TN discusses wastewater recovery options and site requirements before service. Call (629) 209-9274.',
    h1: 'Wastewater Reclaim for Fleet Washing in Nashville & Middle Tennessee',
    overview: [
      'Washing commercial fleets produces wash water that should be managed responsibly, not left running off the lot. Fleet Clean TN takes wash-water management seriously and discusses wastewater handling with every customer before service begins.',
      'Wastewater handling depends on the site. Some locations have wash pads, drains, or containment already in place; others need wash locations and methods chosen carefully to keep water out of storm drains. We review your site, explain what is possible, and agree on an approach before the first wash.',
    ],
    vehicleTypes: [
      'Truck and trailer fleets',
      'Bus and shuttle fleets',
      'Delivery and service fleets',
      'Sites with existing wash pads or drains',
      'Sites with storm-drain exposure',
    ],
    benefits: [
      {
        title: 'Wash water handled deliberately',
        text: 'We talk through where wash water goes before we start washing, so there is a plan instead of a problem.',
      },
      {
        title: 'Site-specific approach',
        text: 'Every yard is different. Drains, grading, and parking layout determine what recovery method makes sense at your location.',
      },
      {
        title: 'Clear expectations up front',
        text: 'We tell you exactly what our washing process involves at your site and what we can and cannot do about water recovery there.',
      },
      {
        title: 'Part of a professional service',
        text: 'Fleet washing done right includes thinking about the lot it happens on. It is a standard part of how we quote and schedule work.',
      },
    ],
    process: [
      {
        title: 'Request a quote',
        text: 'Call (629) 209-9274 or use the quote form. Mention that wastewater handling is a priority for your site.',
      },
      {
        title: 'Site review',
        text: 'We look at your yard’s drains, grading, and washing areas to understand how wash water behaves at your location.',
      },
      {
        title: 'Agree on an approach',
        text: 'We explain what recovery or containment is practical at your site and agree on the washing method before service begins.',
      },
      {
        title: 'Service with the plan in place',
        text: 'Washing proceeds with the agreed wastewater approach as part of the regular service routine.',
      },
    ],
    faqs: [
      {
        question: 'Do you reclaim wash water at every site?',
        answer:
          'Not at every site — wastewater recovery depends on the location. Some sites have drains, pads, or containment in place and some do not. We review each site and are upfront about what is and is not practical there before we quote the work.',
      },
      {
        question: 'What happens to the wash water when you wash our fleet?',
        answer:
          'It depends on your site. We discuss wash-water handling with you during the quote, review your lot’s drains and layout, and agree on an approach before any washing begins.',
      },
      {
        question: 'Does Fleet Clean TN claim full water recovery or zero discharge?',
        answer:
          'No. We do not claim complete water recovery, zero discharge, or any environmental certification. We manage wash water responsibly at the sites we serve and are clear about what our process involves at each location.',
      },
      {
        question: 'What if our site has storm drains near the washing area?',
        answer:
          'Tell us during the quote. Drain location and lot grading are exactly the site details we review, and they shape where and how we wash at your location.',
      },
      {
        question: 'How do we discuss wastewater handling for our yard?',
        answer:
          'Call (629) 209-9274 or submit the quote form. We will schedule a site review and walk you through what is possible at your location.',
      },
    ],
    schemaDescription:
      'Wastewater reclaim and responsible wash-water management for fleet washing in Nashville and Middle Tennessee. Site-specific review before service.',
  },
  {
    slug: 'commercial-van-washing',
    navLabel: 'Commercial Van Washing',
    title: 'Commercial Van Washing Nashville TN | Cargo & Fleet Vans | Fleet Clean TN',
    metaDescription:
      'Commercial van washing in Nashville and Middle Tennessee. Fleet Clean TN washes cargo vans, delivery vans and service fleets on-site. Free quote: (629) 209-9274.',
    h1: 'Commercial Van Washing in Nashville & Middle Tennessee',
    overview: [
      'Commercial vans work harder than almost any other vehicle in a fleet — daily routes, job sites, and customer stops leave them coated in road grime, brake dust, and worksite dirt. Fleet Clean TN washes commercial vans on-site across Nashville and Middle Tennessee, so your vans are clean without losing a day of route time at a wash facility.',
      'Whether you run a few cargo vans or a full delivery fleet, we build washing around your schedule. Clean vans keep your company name readable on every street, protect the vehicle finish, and make drivers feel better about the rig they show up in.',
    ],
    vehicleTypes: [
      'Cargo vans and sprinter vans',
      'Delivery and step vans',
      'Contractor and service vans',
      'Utility and telecom fleets',
      'Passenger and shuttle vans',
    ],
    benefits: [
      {
        title: 'Washed at your lot',
        text: 'Vans stay parked at your facility while we clean them. No routing vans to a wash bay or pulling them off delivery schedules.',
      },
      {
        title: 'Route-ready every morning',
        text: 'We schedule around your dispatch — off-hours or between runs — so drivers start each day with clean vehicles.',
      },
      {
        title: 'Readable branding',
        text: 'Vans are moving advertisements. Washing keeps lettering, wraps, and company graphics legible on every street.',
      },
      {
        title: 'Fits small and large fleets',
        text: 'From a handful of service vans to full delivery operations, we scale the washing plan to your vehicle count.',
      },
    ],
    process: [
      {
        title: 'Request a quote',
        text: 'Call (629) 209-9274 or use the quote form. Tell us how many vans you run and where they are parked.',
      },
      {
        title: 'Confirm scope and schedule',
        text: 'We provide a customized quote and set one-time or recurring dates that fit your routes.',
      },
      {
        title: 'On-site van washing',
        text: 'We arrive at your lot with all washing equipment and clean your vans where they are parked.',
      },
      {
        title: 'Keep them clean',
        text: 'Continue as-needed or set a recurring schedule so your whole van fleet stays consistently presentable.',
      },
    ],
    faqs: [
      {
        question: 'Do you wash cargo and sprinter vans?',
        answer:
          'Yes. We wash cargo vans, sprinter vans, delivery vans, and service vans on-site for businesses across Nashville and Middle Tennessee.',
      },
      {
        question: 'Can you wash vans with company wraps or graphics?',
        answer:
          'Yes. Regular washing is actually good for wraps and graphics — it keeps them clean and readable. We use washing methods appropriate for wrapped vehicles and discuss the details during your quote.',
      },
      {
        question: 'We only have a few vans. Is that enough?',
        answer:
          'Yes. We work with fleets of all sizes, including businesses that operate just a handful of vans. Fleet size shapes the quote, not whether we can help.',
      },
      {
        question: 'Can van washing be bundled with other fleet vehicles?',
        answer:
          'Yes, and it usually should be. If you also run trucks or trailers, washing everything in one on-site visit is the most efficient approach.',
      },
      {
        question: 'How do I get a van washing quote?',
        answer:
          'Call (629) 209-9274 or submit the quote request form. We provide free customized quotes for commercial van washing.',
      },
    ],
    schemaDescription:
      'Commercial van washing in Nashville and Middle Tennessee. On-site washing for cargo vans, delivery vans and service fleets.',
  },
];

export function getService(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}
