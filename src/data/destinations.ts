import { Destination } from '@/types';
import { IMAGES } from './images';

export const INITIAL_DESTINATIONS: Destination[] = [
  {
    id: 'dest-1',
    slug: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    tagline: 'Ancient Sky Citadel & Royal Water Gardens',
    shortDescription:
      'The iconic 5th-century granite fortress rising 200m above emerald forest, surrounded by Dambulla caves and wild elephant parks.',
    overview:
      'Sigiriya stands as the crowning jewel of Sri Lanka’s Cultural Triangle. Built by King Kashyapa in 477 AD, this UNESCO World Heritage citadel pairs symmetrical royal water gardens and renaissance-like rock frescoes with sweeping jungle horizons.',
    bestTimeToVisit: 'January – September (clear sunrise climbs)',
    elevationOrClimate: 'Tropical Dry Zone · 28–33°C',
    driveFromColombo: '3.5 Hours via Kurunegala',
    heroImage: IMAGES.sigiriyaAerial,
    gallery: [IMAGES.sigiriyaAerial, IMAGES.sigiriyaCitadel, IMAGES.dambullaCave, IMAGES.minneriyaElephants],
    topAttractions: [
      {
        name: 'Sigiriya Lion Rock Summit',
        description: 'Climb through colossal carved lion paws to the ancient sky palace ruins.',
        duration: '2.5 – 3 Hours',
      },
      {
        name: 'Pidurangala Rock Sunrise',
        description: 'Panoramic neighbouring volcanic outcrop offering the classic front-facing view of Sigiriya.',
        duration: '1.5 – 2 Hours',
      },
      {
        name: 'Minneriya Elephant Gathering',
        description: 'Private 4x4 jeep safari witnessing hundreds of wild Asian elephants beside the ancient tank.',
        duration: '3 Hours',
      },
    ],
    travelTips: [
      'Start your Sigiriya climb at 06:45 AM to avoid midday sun and tour coach crowds.',
      'Pair Sigiriya with Dambulla Cave Temple in the afternoon before heading south to Kandy.',
    ],
    featuredTourSlugs: ['sigiriya-dambulla'],
    featuredPackageSlugs: ['05-days-cultural-hill-country', '07-days-best-of-sri-lanka'],
    transferSlug: 'bia-to-sigiriya',
  },
  {
    id: 'dest-2',
    slug: 'kandy',
    name: 'Kandy',
    region: 'Cultural Triangle',
    tagline: 'Sacred Royal Capital Beside Misty Hills',
    shortDescription:
      'Home to the Temple of the Sacred Tooth Relic, Peradeniya Royal Botanical Gardens, and timeless Kandyan arts.',
    overview:
      'Nestled around a tranquil central lake and encircled by forested mountain ridges, Kandy was the final stronghold of Sri Lankan monarchs. Today it bridges sacred Buddhist devotion with highland tea trails.',
    bestTimeToVisit: 'Year-round (Esala Perahera Festival in July/August)',
    elevationOrClimate: '500m Elevation · 22–28°C',
    driveFromColombo: '2.5 – 3 Hours',
    heroImage: IMAGES.kandyTemple,
    gallery: [IMAGES.kandyTemple, IMAGES.kandyLakeDusk, IMAGES.aboutTeaTasting],
    topAttractions: [
      {
        name: 'Sri Dalada Maligawa',
        description: 'The golden-roofed Temple of the Sacred Tooth Relic with evening ceremonial drumming.',
        duration: '1.5 Hours',
      },
      {
        name: 'Peradeniya Botanical Gardens',
        description: '147 acres of royal palm avenues, giant bamboo, and orchid pavilions.',
        duration: '2 Hours',
      },
    ],
    travelTips: [
      'Dress modestly covering shoulders and knees when visiting the Temple of the Tooth.',
      'Attending the 06:30 PM Puja ceremony offers a rich sensory experience.',
    ],
    featuredTourSlugs: ['kandy-cultural'],
    featuredPackageSlugs: ['05-days-cultural-hill-country', '07-days-best-of-sri-lanka'],
    transferSlug: 'bia-to-kandy',
  },
  {
    id: 'dest-3',
    slug: 'ella',
    name: 'Ella',
    region: 'Hill Country',
    tagline: 'Emerald Cloud Forest, Nine Arch Viaduct & Tea Ridges',
    shortDescription:
      'Misty mountain gaps, iconic blue highland trains crossing Demodara Nine Arch Bridge, and scenic ridge hikes.',
    overview:
      'Perched at over 1,000 meters above sea level, Ella blends dramatic cloud-forest cliffs with laid-back boutique hospitality. Arrive by scenic highland railway while your Ceylonix Drive chauffeur handles your luggage and awaits at the station.',
    bestTimeToVisit: 'December – May & August – September',
    elevationOrClimate: '1,041m Elevation · Crisp 18–25°C',
    driveFromColombo: '4.5 – 5 Hours',
    heroImage: IMAGES.ellaGapSunrise,
    gallery: [IMAGES.ellaGapSunrise, IMAGES.ellaNineArch, IMAGES.ellaLittleAdamsPeak, IMAGES.ravanaWaterfall],
    topAttractions: [
      {
        name: 'Demodara Nine Arch Bridge',
        description: 'Iconic colonial stone viaduct framed by emerald jungle and passing blue mountain trains.',
        duration: '1 – 1.5 Hours',
      },
      {
        name: 'Little Adam’s Peak',
        description: 'Accessible 45-minute ridge trail offering 360-degree sunrise panoramas across Ella Gap.',
        duration: '1.5 – 2 Hours',
      },
      {
        name: 'Ravana Waterfall & Flying Ravana',
        description: 'Multi-tiered highland cascade along the scenic descent toward the southern plains.',
        duration: '45 Mins',
      },
    ],
    travelTips: [
      'Pair the Nanu Oya to Ella train ride with private chauffeur luggage transfer.',
      'Visit Nine Arch Bridge at 08:30 AM or 03:30 PM for gentle light and train crossings.',
    ],
    featuredTourSlugs: ['kandy-cultural'],
    featuredPackageSlugs: ['05-days-cultural-hill-country', '07-days-best-of-sri-lanka'],
    transferSlug: 'bia-to-ella',
  },
  {
    id: 'dest-4',
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Hill Country',
    tagline: 'Mist-Kissed Tea Estates & Heritage Highland Retreats',
    shortDescription:
      'Rolling Ceylon tea terraces, colonial heritage bungalows, cascading waterfalls, and cool mountain mornings.',
    overview:
      'Known affectionately as "Little England", Nuwara Eliya sits at nearly 1,900 meters amidst some of the world’s finest high-grown tea gardens. Unwind in heritage planter bungalows with roaring fireplaces and private tea tastings.',
    bestTimeToVisit: 'January – April & July – September',
    elevationOrClimate: '1,868m Elevation · Cool 12–21°C',
    driveFromColombo: '4 – 4.5 Hours',
    heroImage: IMAGES.nuwaraEliyaTea,
    gallery: [IMAGES.nuwaraEliyaTea, IMAGES.nuwaraEliyaPluckers, IMAGES.teaBungalowPool],
    topAttractions: [
      {
        name: 'Pedro & Damro Tea Estates',
        description: 'Tour historic wooden tea factories and taste single-origin Silver Tips.',
        duration: '1.5 Hours',
      },
      {
        name: 'Horton Plains & World’s End',
        description: 'Early morning highland plateau trek overlooking a dramatic 880m sheer drop.',
        duration: '4 Hours',
      },
    ],
    travelTips: [
      'Pack warm evening layers as temperatures dip into the low teens after sunset.',
    ],
    featuredTourSlugs: ['kandy-cultural'],
    featuredPackageSlugs: ['05-days-cultural-hill-country', '10-14-days-complete-island-explorer'],
    transferSlug: 'bia-to-nuwara-eliya',
  },
  {
    id: 'dest-5',
    slug: 'galle',
    name: 'Galle',
    region: 'Southern Coast',
    tagline: 'UNESCO Living Fort & Coastal Colonial Elegance',
    shortDescription:
      '17th-century Dutch maritime bastions, sunlit cobblestone lanes, boutique art galleries, and sunset lighthouse views.',
    overview:
      'A living UNESCO World Heritage masterpiece on Sri Lanka’s southwest headland. Inside the monumental coral-stone ramparts, centuries-old Dutch townhouses now house refined boutique hotels, artisan jewelers, and oceanfront dining.',
    bestTimeToVisit: 'November – April (sunny dry season)',
    elevationOrClimate: 'Coastal Tropical · 26–31°C',
    driveFromColombo: '1.75 – 2 Hours via Southern Expressway',
    heroImage: IMAGES.galleFortLighthouse,
    gallery: [IMAGES.galleFortLighthouse, IMAGES.galleCobblestones, IMAGES.unawatunaBay],
    topAttractions: [
      {
        name: 'Galle Lighthouse & Flag Rock Bastion',
        description: 'Iconic white coastal lighthouse and sunset promenade atop historic ocean walls.',
        duration: '1.5 Hours',
      },
      {
        name: 'Pedlar Street & Maritime Heritage',
        description: 'Explore Dutch Reformed Church, National Maritime Museum, and courtyard cafés.',
        duration: '2 Hours',
      },
    ],
    travelTips: [
      'Walk the western ramparts between 05:15 PM and 06:15 PM for golden sunset views.',
    ],
    featuredTourSlugs: ['galle-down-south'],
    featuredPackageSlugs: ['07-days-best-of-sri-lanka', '10-14-days-complete-island-explorer'],
    transferSlug: 'bia-to-galle',
  },
  {
    id: 'dest-6',
    slug: 'mirissa',
    name: 'Mirissa',
    region: 'Southern Coast',
    tagline: 'Turquoise Crescent Bays & Blue Whale Sanctuary',
    shortDescription:
      'Palm-crowned Coconut Tree Hill, tranquil surfing coves, and seasonal deep-sea blue whale expeditions.',
    overview:
      'Mirissa and neighbouring Weligama offer Sri Lanka’s most photogenic southern coastline—combining serene golden bays, boutique clifftop villas, and access to one of the world’s premier blue whale migration corridors.',
    bestTimeToVisit: 'November – April (prime whale watching)',
    elevationOrClimate: 'Coastal Tropical · 27–31°C',
    driveFromColombo: '2.5 Hours via E01 Expressway',
    heroImage: IMAGES.mirissaCoconutHill,
    gallery: [IMAGES.mirissaCoconutHill, IMAGES.mirissaWhales, IMAGES.bentotaBeach],
    topAttractions: [
      {
        name: 'Coconut Tree Hill Promontory',
        description: 'Red-cliff palm grove overlooking turquoise swells at sunrise and sunset.',
        duration: '45 Mins',
      },
      {
        name: 'Blue Whale Expedition',
        description: 'Dawn yacht departures from Mirissa Harbour spotting blue whales and spinner dolphins.',
        duration: '4 Hours',
      },
    ],
    travelTips: [
      'Book an early-morning catamaran departure for calmest sea conditions.',
    ],
    featuredTourSlugs: ['galle-down-south'],
    featuredPackageSlugs: ['07-days-best-of-sri-lanka', '10-14-days-complete-island-explorer'],
    transferSlug: 'bia-to-mirissa',
  },
  {
    id: 'dest-7',
    slug: 'yala',
    name: 'Yala & Udawalawe',
    region: 'Wildlife & East',
    tagline: 'Wild Leopard Kingdom & Elephant Sanctuaries',
    shortDescription:
      'Premier private 4x4 safaris tracking elusive Sri Lankan leopards, sloth bears, and matriarch elephant herds.',
    overview:
      'Sri Lanka’s southeast wilderness pairs coastal lagoons and granite outcrops in Yala—home to the highest density of leopards in Asia—with the serene mountain-backed reservoirs of Udawalawe.',
    bestTimeToVisit: 'February – July (dry-season waterhole sightings)',
    elevationOrClimate: 'Dry Coastal Scrub · 27–34°C',
    driveFromColombo: '4.5 Hours via E01 Expressway',
    heroImage: IMAGES.yalaLeopard,
    gallery: [IMAGES.yalaLeopard, IMAGES.udawalaweElephants, IMAGES.minneriyaElephants],
    topAttractions: [
      {
        name: 'Yala Block 1 Private 4x4 Safari',
        description: 'Dawn or afternoon game drive with an experienced wildlife tracker.',
        duration: '4 – 6 Hours',
      },
      {
        name: 'Udawalawe Elephant Transit Home',
        description: 'Observe rescued baby elephants being rehabilitated for release into the wild.',
        duration: '1.5 Hours',
      },
    ],
    travelTips: [
      'Choose a dawn 05:30 AM entry when leopards patrol quiet sand tracks.',
    ],
    featuredTourSlugs: ['sigiriya-dambulla'],
    featuredPackageSlugs: ['07-days-best-of-sri-lanka', '10-14-days-complete-island-explorer'],
    transferSlug: 'bia-to-ella',
  },
  {
    id: 'dest-8',
    slug: 'colombo',
    name: 'Colombo',
    region: 'Western Hub',
    tagline: 'Cosmopolitan Oceanfront Capital & Bawa Modernism',
    shortDescription:
      'Colonial fort facades, Beira Lake floating temples, vibrant Pettah bazaars, and contemporary skyline dining.',
    overview:
      'A dynamic gateway blending Portuguese, Dutch, and British heritage with contemporary Sri Lankan design by Geoffrey Bawa, celebrated culinary venues, and seaside sunsets along Galle Face Green.',
    bestTimeToVisit: 'Year-round',
    elevationOrClimate: 'Coastal Tropical · 27–32°C',
    driveFromColombo: '35 Mins from BIA via E03',
    heroImage: IMAGES.colomboSkyline,
    gallery: [IMAGES.colomboSkyline, IMAGES.colomboDusk, IMAGES.biaSunsetMercedes],
    topAttractions: [
      {
        name: 'Gangaramaya & Seema Malaka',
        description: 'Iconic Buddhist museum temple and peaceful over-water pavilion on Beira Lake.',
        duration: '1.5 Hours',
      },
      {
        name: 'Old Dutch Hospital & Galle Face',
        description: 'Heritage dining courtyard and historic oceanfront promenade.',
        duration: '2 Hours',
      },
    ],
    travelTips: [
      'Pair a Colombo City Tour with your arrival afternoon or final departure evening.',
    ],
    featuredTourSlugs: ['colombo-city'],
    featuredPackageSlugs: ['10-14-days-complete-island-explorer'],
    transferSlug: 'bia-to-colombo',
  },
];
