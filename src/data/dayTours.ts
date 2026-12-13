import { DayTour } from '@/types';
import { IMAGES } from './images';

export const INITIAL_DAY_TOURS: DayTour[] = [
  {
    id: 'dt-1',
    slug: 'sigiriya-dambulla',
    title: 'Sigiriya & Dambulla Day Tour',
    subtitle:
      'Ascend the legendary 5th-century palace citadel suspended above emerald canopies, explore gilded cave sanctuaries, and experience Sri Lanka’s Cultural Triangle in executive comfort.',
    category: 'Cultural & Heritage',
    duration: '12 – 14 Hours',
    pickupAreas: ['Colombo', 'Negombo', 'Katunayake (BIA)'],
    priceUsd: 85,
    rating: 4.9,
    reviewCount: 342,
    coverImage: IMAGES.sigiriyaAerial,
    gallery: [
      IMAGES.sigiriyaAerial,
      IMAGES.dambullaMurals,
      IMAGES.villageFeast,
      IMAGES.minneriyaElephants,
      IMAGES.fleetLuxuryInterior,
    ],
    overview:
      'Embark on an immersive private expedition through Sri Lanka’s renowned Cultural Triangle. Guided by your dedicated, professional chauffeur-ambassador, this full-day private itinerary takes you directly from your Colombo, Negombo, or BIA hotel to the 5th-century Sigiriya Lion Rock Fortress and the subterranean sanctity of the Dambulla Royal Cave Temples.',
    highlights: [
      {
        title: 'Sigiriya Rock Fortress & Frescoes',
        subtitle: 'UNESCO World Heritage',
        description:
          'Climb past the Mirror Wall and Lion Paws to King Kashyapa’s 5th-century sky citadel and panoramic summit terraces.',
      },
      {
        title: 'Dambulla Royal Cave Monasteries',
        subtitle: '1st Century BC Heritage',
        description:
          'Step into five sacred caverns filled with 150+ gilded Buddha statues and 2,100 sqm of masterfully preserved murals.',
      },
      {
        title: 'Kamatha Rustic Culinary Tasting',
        subtitle: 'Authentic Rural Hospitality',
        description:
          'Enjoy an authentic Sri Lankan clay-pot lunch cooked over firewood in a tranquil paddy-field village pavilion.',
      },
      {
        title: 'Optional Sunset Wildlife Safari',
        subtitle: 'Seasonal Safari Add-on',
        description:
          'Extend your afternoon with a private 4x4 jeep charter into Minneriya or Kaudulla to witness wild Asian elephant herds.',
      },
    ],
    routeSummary: 'Colombo / Negombo → Kurunegala → Dambulla → Sigiriya & Return',
    mileageKm: 340,
    driveHours: '3.5 hrs outbound · 5–6 hrs touring · 3.5 hrs return',
    itinerary: [
      {
        time: '05:30 AM – 06:00 AM',
        title: 'VIP Hotel or Airport Pickup',
        location: 'Colombo, Negombo, or Katunayake',
        description:
          'Meet your uniformed Ceylonix Drive chauffeur in a climate-controlled hybrid sedan or luxury SUV stocked with chilled mineral water and refreshing wet towels.',
      },
      {
        time: '09:15 AM',
        title: 'Ascent of Sigiriya Lion Rock Fortress',
        location: 'UNESCO World Heritage Sanctuary',
        description:
          'Arrive early to beat the midday sun. Explore symmetrical water gardens, boulder arches, ancient frescoes, and the summit palace ruins.',
        tip: 'Pro Tip: Your driver handles parking and guides you directly to the quietest ticketing entrance.',
      },
      {
        time: '12:30 PM',
        title: 'Authentic Rural Paddy-Field Lunch',
        location: 'Sigiriya Village Pavilion',
        description:
          'Recharge with freshly prepared Sri Lankan curries served in clay pots overlooking emerald rice fields.',
      },
      {
        time: '02:00 PM',
        title: 'Dambulla Royal Cave Monasteries',
        location: 'Golden Temple Complex',
        description:
          'A short scenic drive brings you to Dambulla’s five gilded cave sanctuaries perched high on a granite outcrop.',
      },
      {
        time: '03:30 PM',
        title: 'Optional Minneriya Elephant Safari',
        location: 'Minneriya / Kaudulla National Park',
        description:
          'Upgrade your afternoon with a private open-top 4x4 safari to witness Sri Lanka’s legendary wild elephant gathering.',
      },
      {
        time: '06:00 PM',
        title: 'Comfortable Express Return Drive',
        location: 'Colombo / Negombo Drop-off',
        description:
          'Relax in reclining leather comfort on the return journey, arriving back at your hotel between 09:00 PM and 09:30 PM.',
      },
    ],
    inclusions: [
      'Private air-conditioned executive vehicle dedicated solely to your group',
      'Fluent English-speaking, SLTDA-licensed chauffeur-guide',
      'All Central Expressway tolls, fuel, and site parking fees',
      'Chilled bottled mineral water & complimentary refreshing towels',
      'Flexible photo & artisan coffee stops along the route',
      'Driver meals, allowances, and comprehensive passenger insurance',
    ],
    exclusions: [
      'Sigiriya & Dambulla monument entrance tickets (payable at gate or online)',
      'Optional Minneriya 4x4 safari jeep hire & park permits',
      'Lunch, snacks, and personal refreshments',
      'Gratuities for your chauffeur-guide (discretionary)',
    ],
    addons: [
      {
        id: 'add-minneriya',
        name: 'Minneriya 4x4 Jeep Safari',
        priceUsd: 95,
        duration: '3 Hours',
        badge: 'Most Popular',
        description: 'Private 4x4 open-top safari jeep with tracker & park entry logistics.',
      },
      {
        id: 'add-spice',
        name: 'Ayurvedic Spice Garden Walk',
        priceUsd: 0,
        duration: '45 Minutes',
        badge: 'Complimentary',
        description: 'Guided walk through fragrant cinnamon, cardamom, and herbal plots.',
      },
      {
        id: 'add-pidurangala',
        name: 'Pidurangala Rock Sunrise Upgrade',
        priceUsd: 15,
        duration: '2 Hours',
        description: 'Early 04:30 AM departure for panoramic sunrise views facing Lion Rock.',
      },
      {
        id: 'add-village',
        name: 'Catamaran & Bullock Cart Ride',
        priceUsd: 25,
        duration: '1.5 Hours',
        description: 'Traditional rural lake crossing and village craft experience.',
      },
    ],
    preparationTips: [
      {
        title: 'Temple Modesty Code',
        description: 'Shoulders and knees must be covered inside Dambulla Caves; bring light cotton wraps and socks for hot stone steps.',
      },
      {
        title: 'Footwear & Sun Gear',
        description: 'Sigiriya involves ~1,200 stone and iron steps. Wear breathable walking shoes, sunscreen, and a sun hat.',
      },
      {
        title: 'Currency & Passes',
        description: 'Monument tickets accept USD cards and LKR cash. Your chauffeur will assist at every ticket desk.',
      },
    ],
    faqs: [
      {
        question: 'Can we customize the pickup time in the morning?',
        answer: 'Yes. While 05:30 AM–06:00 AM is ideal to reach Sigiriya before peak heat, your pickup time is 100% flexible.',
      },
      {
        question: 'Are monument tickets included in the vehicle rate?',
        answer: 'No, monument entrance passes are separate so you only pay official government rates with zero markup.',
      },
      {
        question: 'Can we finish with a drop-off in Kandy instead of Colombo?',
        answer: 'Yes! You can end your day tour in Kandy, Habarana, or Trincomalee with a custom drop-off adjustment.',
      },
    ],
    vehicleRates: [
      { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Axio / Premio', priceUsd: 85 },
      { label: 'Luxury SUV (1–4 Pax)', category: 'Toyota Land Cruiser Prado', priceUsd: 135 },
      { label: 'Premium Van (4–8 Pax)', category: 'Toyota KDH High-Roof', priceUsd: 115 },
    ],
    published: true,
    featured: true,
  },
  {
    id: 'dt-2',
    slug: 'galle-down-south',
    title: 'Galle & Down South Day Tour',
    subtitle:
      'Glide down the Southern Expressway to explore UNESCO Galle Dutch Fort, tranquil Madu River mangroves, sea turtle sanctuaries, and iconic stilt fishermen.',
    category: 'Coastal & Fort',
    duration: '10 – 11 Hours',
    pickupAreas: ['Colombo', 'Negombo', 'Bentota', 'Kalutara'],
    priceUsd: 70,
    rating: 4.9,
    reviewCount: 289,
    coverImage: IMAGES.galleFortLighthouse,
    gallery: [
      IMAGES.galleFortLighthouse,
      IMAGES.galleCobblestones,
      IMAGES.maduRiverSafari,
      IMAGES.mirissaCoconutHill,
      IMAGES.bentotaBeach,
    ],
    overview:
      'Discover Sri Lanka’s enchanting southern coastline on a seamless private day journey. Travel effortlessly along the Southern Expressway (E01) before winding past palm-fringed coves, historic colonial ramparts inside Galle Fort, cinnamon-scented river islands, and oceanfront sunset cafés.',
    highlights: [
      {
        title: 'UNESCO Galle Dutch Fort',
        subtitle: '17th-Century Maritime Bastion',
        description:
          'Stroll cobblestone lanes lined with Dutch-era mansions, boutique galleries, Pedlar Street cafés, and the iconic white lighthouse.',
      },
      {
        title: 'Madu Ganga Mangrove Boat Safari',
        subtitle: 'Biosphere Reserve',
        description:
          'Cruise serene waterways in Balapitiya past cinnamon islands, Buddhist islets, and lush mangrove tunnels.',
      },
      {
        title: 'Kosgoda Sea Turtle Sanctuary',
        subtitle: 'Conservation Visit',
        description:
          'Learn how endangered Olive Ridley and Green sea turtles are rehabilitated and protected along the southern shore.',
      },
      {
        title: 'Southern Coast & Stilt Fishermen',
        subtitle: 'Unawatuna & Weligama',
        description:
          'Pause at golden crescent bays, Coconut Tree Hill viewpoints, and traditional stilt fishing perches.',
      },
    ],
    routeSummary: 'Colombo → Southern Expressway (E01) → Galle Fort → Balapitiya → Return',
    mileageKm: 265,
    driveHours: '2 hrs via E01 · 6 hrs coastal touring · 2 hrs return',
    itinerary: [
      {
        time: '07:30 AM',
        title: 'Private Hotel Pickup & Expressway Cruise',
        location: 'Colombo / Bentota',
        description:
          'Depart in comfort via the Southern Expressway, bypassing coastal traffic to reach Galle in under two hours.',
      },
      {
        time: '09:30 AM',
        title: 'Guided Walk Inside UNESCO Galle Fort',
        location: 'Galle Fort Ramparts & Lighthouse',
        description:
          'Explore Flag Rock Bastion, the Dutch Reformed Church, Maritime Museum, and artisanal gem and lace boutiques.',
      },
      {
        time: '12:30 PM',
        title: 'Oceanfront Lunch at Fort or Unawatuna',
        location: 'Galle / Unawatuna Cove',
        description:
          'Dine at a historic courtyard restaurant inside the Fort or unwind beside turquoise waves in Unawatuna.',
      },
      {
        time: '02:30 PM',
        title: 'Madu River Mangrove Safari & Cinnamon Island',
        location: 'Balapitiya Estuary',
        description:
          'Board a shaded private riverboat to explore cinnamon-peeling traditions and serene mangrove channels.',
      },
      {
        time: '04:30 PM',
        title: 'Sea Turtle Conservation & Sunset Return',
        location: 'Kosgoda / Colombo',
        description:
          'Visit the turtle conservation sanctuary before cruising smoothly back to your Colombo hotel by evening.',
      },
    ],
    inclusions: [
      'Private air-conditioned executive vehicle for your group',
      'English-speaking SLTDA-accredited chauffeur-guide',
      'All Southern Expressway (E01) tolls, fuel, and parking fees',
      'Complimentary chilled bottled water & cold towels',
      'Flexible pacing with hotel drop-off anywhere in Colombo or Negombo',
    ],
    exclusions: [
      'Madu River private boat hire & turtle sanctuary entry fee',
      'Lunch, café beverages, and personal shopping',
      'Gratuities (optional)',
    ],
    addons: [
      {
        id: 'add-madu',
        name: 'Private Madu River Boat Charter',
        priceUsd: 28,
        duration: '1.5 Hours',
        badge: 'Guest Favorite',
        description: 'Shaded private boat with local skipper and cinnamon island tasting.',
      },
      {
        id: 'add-lunuganga',
        name: 'Geoffrey Bawa Lunuganga Estate Tour',
        priceUsd: 25,
        duration: '1.5 Hours',
        description: 'Guided architectural walk through Sri Lanka’s most celebrated tropical garden estate.',
      },
    ],
    preparationTips: [
      {
        title: 'Coastal Sun Protection',
        description: 'Galle Fort ramparts have limited shade at midday—pack sunglasses, breathable linen, and sun protection.',
      },
      {
        title: 'Optional Swimwear',
        description: 'Bring swimwear and a towel if you wish to stop for a dip at Unawatuna or Jungle Beach.',
      },
    ],
    faqs: [
      {
        question: 'Are Southern Expressway highway tolls included?',
        answer: 'Yes, all E01 expressway tolls are completely covered in your quoted Ceylonix Drive rate.',
      },
      {
        question: 'Can we be dropped off at a southern beach resort instead of returning to Colombo?',
        answer: 'Absolutely. You can finish in Galle, Unawatuna, Weligama, or Mirissa at no extra hassle.',
      },
    ],
    vehicleRates: [
      { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Axio / Premio', priceUsd: 70 },
      { label: 'Luxury SUV (1–4 Pax)', category: 'Toyota Land Cruiser Prado', priceUsd: 115 },
      { label: 'Premium Van (4–8 Pax)', category: 'Toyota KDH High-Roof', priceUsd: 98 },
    ],
    published: true,
    featured: true,
  },
  {
    id: 'dt-3',
    slug: 'kandy-cultural',
    title: 'Kandy Cultural Day Tour',
    subtitle:
      'Journey into Sri Lanka’s misty royal hill capital to experience the Sacred Temple of the Tooth, Peradeniya Royal Botanical Gardens, and vibrant Kandyan heritage.',
    category: 'Cultural & Heritage',
    duration: '11 – 12 Hours',
    pickupAreas: ['Colombo', 'Negombo', 'Katunayake (BIA)'],
    priceUsd: 75,
    rating: 4.8,
    reviewCount: 264,
    coverImage: IMAGES.kandyTemple,
    gallery: [
      IMAGES.kandyTemple,
      IMAGES.kandyLakeDusk,
      IMAGES.nuwaraEliyaTea,
      IMAGES.aboutTeaTasting,
      IMAGES.fleetPremioSedan,
    ],
    overview:
      'Ascend from the tropical lowlands into the lush mountain kingdom of Kandy. This curated day tour combines sacred Buddhist heritage at Sri Dalada Maligawa, colonial botanical splendor in Peradeniya, spice-scented foothill stops, and an evening cultural dance performance.',
    highlights: [
      {
        title: 'Temple of the Sacred Tooth Relic',
        subtitle: 'Sri Dalada Maligawa',
        description:
          'Witness traditional drumming rituals and gilded Kandyan woodcarving inside Sri Lanka’s most revered Buddhist shrine.',
      },
      {
        title: 'Royal Botanical Gardens, Peradeniya',
        subtitle: '147 Acres of Flora',
        description:
          'Wander beneath towering avenue palms, giant bamboo groves, and the celebrated Orchid House beside the Mahaweli River.',
      },
      {
        title: 'Bahirawakanda & Kandy Lake Overlook',
        subtitle: 'Panoramic City Vistas',
        description:
          'Capture sweeping views over the emerald basin of Kandy and enjoy a relaxed lakeside promenade walk.',
      },
      {
        title: 'Kandyan Cultural Dance Show',
        subtitle: 'Traditional Performing Arts',
        description:
          'Experience Ves dancers, fire-walking finales, and ceremonial drummers at the Kandy Cultural Centre.',
      },
    ],
    routeSummary: 'Colombo → Kadugannawa Pass → Peradeniya → Kandy City & Return',
    mileageKm: 245,
    driveHours: '3 hrs outbound · 5 hrs touring · 3 hrs return',
    itinerary: [
      {
        time: '06:30 AM',
        title: 'Morning Departure via Scenic Mountain Highway',
        location: 'Colombo / Negombo Pickup',
        description:
          'Climb through the Kadugannawa rock tunnel and scenic foothill valleys with an optional King Coconut refreshment stop.',
      },
      {
        time: '09:45 AM',
        title: 'Royal Botanical Gardens of Peradeniya',
        location: 'Peradeniya',
        description:
          'Enjoy an unhurried morning stroll through royal palm avenues, suspension bridges, and exotic spice collections.',
      },
      {
        time: '12:15 PM',
        title: 'Hilltop Lunch & Gem Lapidary Insight',
        location: 'Kandy Overlook',
        description:
          'Savor a highland lunch overlooking the Mahaweli valley followed by a private visit to a certified Ceylon sapphire museum.',
      },
      {
        time: '02:30 PM',
        title: 'Temple of the Sacred Tooth & Lake Walk',
        location: 'Kandy Sacred Precinct',
        description:
          'Explore the inner sanctum, Alut Maligawa museum, and the serene octagonal pavilion beside Kandy Lake.',
      },
      {
        time: '05:00 PM',
        title: 'Kandyan Cultural Show & Evening Return',
        location: 'Kandy Town → Colombo',
        description:
          'Watch the traditional drum and fire performance before your smooth chauffeured return to Colombo.',
      },
    ],
    inclusions: [
      'Private air-conditioned vehicle and fuel',
      'SLTDA-licensed English-speaking chauffeur-guide',
      'Parking fees, highway tolls, and complimentary chilled water',
      'Direct hotel pickup and drop-off',
    ],
    exclusions: [
      'Temple of the Tooth, Botanical Gardens, and Cultural Show tickets',
      'Meals, drinks, and personal expenses',
    ],
    addons: [
      {
        id: 'add-tea-estate',
        name: 'Giragama Tea Factory Tasting',
        priceUsd: 10,
        duration: '1 Hour',
        badge: 'Recommended',
        description: 'Guided highland tea processing walk with fresh Ceylon Pekoe tasting.',
      },
    ],
    preparationTips: [
      {
        title: 'Sacred Temple Attire',
        description: 'White or modest attire covering shoulders and knees is required at Sri Dalada Maligawa.',
      },
    ],
    faqs: [
      {
        question: 'Can we stop at Pinnawala Elephant Orphanage on the way?',
        answer: 'Yes, Pinnawala lies right along the Kegalle corridor and can be added seamlessly at no extra vehicle fee.',
      },
    ],
    vehicleRates: [
      { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Axio / Premio', priceUsd: 75 },
      { label: 'Luxury SUV (1–4 Pax)', category: 'Toyota Land Cruiser Prado', priceUsd: 120 },
      { label: 'Premium Van (4–8 Pax)', category: 'Toyota KDH High-Roof', priceUsd: 105 },
    ],
    published: true,
    featured: true,
  },
  {
    id: 'dt-4',
    slug: 'colombo-city',
    title: 'Colombo City Tour',
    subtitle:
      'Experience Sri Lanka’s vibrant commercial capital—from colonial Fort landmarks and Geoffrey Bawa architecture to Pettah markets, Gangaramaya Temple, and Galle Face sunset.',
    category: 'City & Architecture',
    duration: '6 – 8 Hours',
    pickupAreas: ['Colombo', 'Mount Lavinia', 'Negombo', 'Port Cruise Terminal'],
    priceUsd: 50,
    rating: 4.8,
    reviewCount: 215,
    coverImage: IMAGES.colomboSkyline,
    gallery: [
      IMAGES.colomboSkyline,
      IMAGES.colomboDusk,
      IMAGES.fleetPremioSedan,
      IMAGES.fleetAxioHybrid,
      IMAGES.aboutTeaTasting,
    ],
    overview:
      'Ideal for arrival days, cruise shore excursions, or departure stopovers. Discover Colombo’s layered heritage where Dutch colonial hospices, bustling spice bazaars, peaceful lake pavilions, and contemporary skyscrapers coexist along the Indian Ocean.',
    highlights: [
      {
        title: 'Gangaramaya Temple & Seema Malaka',
        subtitle: 'Architectural Icon',
        description:
          'Visit Colombo’s ornate Buddhist complex and Geoffrey Bawa’s tranquil floating meditation pavilion on Beira Lake.',
      },
      {
        title: 'Old Fort, Red Mosque & Pettah Markets',
        subtitle: 'Living Heritage',
        description:
          'Admire the candy-striped Jami Ul-Alfar Mosque, Old Dutch Hospital, and vibrant spice & textile streets.',
      },
      {
        title: 'Lotus Tower & Independence Square',
        subtitle: 'Modern & Civic Landmarks',
        description:
          'Drive through Cinnamon Gardens past Viharamahadevi Park, Independence Memorial Hall, and the Lotus Tower skyline.',
      },
      {
        title: 'Galle Face Green Sunset Promenade',
        subtitle: 'Oceanfront Finale',
        description:
          'Conclude at golden hour along the oceanfront esplanade with iconic Colombo street snacks or high tea at Galle Face Hotel.',
      },
    ],
    routeSummary: 'Colombo Hotel / Port → Fort & Pettah → Gangaramaya → Cinnamon Gardens → Galle Face',
    mileageKm: 55,
    driveHours: '6–8 hours flexible city touring',
    itinerary: [
      {
        time: '09:00 AM',
        title: 'Colombo Fort & Old Dutch Hospital',
        location: 'Colombo 01',
        description:
          'Begin at the restored 17th-century Dutch Hospital precinct, Lighthouse Clock Tower, and colonial banking quarter.',
      },
      {
        time: '10:30 AM',
        title: 'Pettah Bazaars & Jami Ul-Alfar Mosque',
        location: 'Pettah Market District',
        description:
          'Enjoy a guided chauffeur drop-and-meet loop through the vibrant Red Mosque and aromatic Pettah spice lanes.',
      },
      {
        time: '12:30 PM',
        title: 'Artisanal Ceylon Tea & Ministry of Crab / Local Lunch',
        location: 'Cinnamon Gardens',
        description:
          'Stop at a refined Colombo dining pavilion or boutique tea lounge before exploring Independence Square.',
      },
      {
        time: '02:30 PM',
        title: 'Gangaramaya Temple & Lotus Tower Panorama',
        location: 'Beira Lake',
        description:
          'Explore the museum collection at Gangaramaya and capture photos of Lotus Tower reflecting over Beira Lake.',
      },
      {
        time: '05:00 PM',
        title: 'Galle Face Green Sunset & Drop-off',
        location: 'Galle Face Promenade',
        description:
          'Watch the Indian Ocean sunset before returning to your hotel, cruise ship, or BIA Airport.',
      },
    ],
    inclusions: [
      'Private air-conditioned city vehicle with English-speaking chauffeur',
      'All city fuel, tolls, and parking fees',
      'Chilled water bottles and Wi-Fi hotspot onboard',
      'Flexible pickup from hotels, Colombo Port, or BIA Airport',
    ],
    exclusions: [
      'Lotus Tower observation deck & temple entrance tickets',
      'Meals, high tea, and shopping purchases',
    ],
    addons: [
      {
        id: 'add-bawa',
        name: 'Geoffrey Bawa Number 11 Residence Visit',
        priceUsd: 20,
        duration: '1 Hour',
        description: 'Reservation assistance and chauffeur waiting for Bawa’s iconic Colombo townhouse.',
      },
    ],
    preparationTips: [
      {
        title: 'Cruise & Transit Friendly',
        description: 'Luggage fits safely in your private vehicle trunk—perfect before late-night flights.',
      },
    ],
    faqs: [
      {
        question: 'Can this tour end at Bandaranaike International Airport (BIA)?',
        answer: 'Yes! Many travelers pair our Colombo City Tour with a direct evening drop-off at BIA Terminal.',
      },
    ],
    vehicleRates: [
      { label: 'Executive Sedan (1–2 Pax)', category: 'Toyota Axio / Premio', priceUsd: 50 },
      { label: 'Luxury SUV (1–4 Pax)', category: 'Toyota Land Cruiser Prado', priceUsd: 85 },
      { label: 'Premium Van (4–8 Pax)', category: 'Toyota KDH High-Roof', priceUsd: 75 },
    ],
    published: true,
    featured: true,
  },
];
