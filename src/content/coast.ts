/**
 * All copy and imagery for the page lives here so photos can be swapped
 * (e.g. for permissioned footage) without touching components.
 */

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Video = { src: string; srcLarge?: string; poster: string };

export const hero: Photo & { video: Video } = {
  src: "/images/hero-poster-v2.jpg",
  alt: "Drone view along a forested headland and a long pale beach on the Cambodian coast, calm sea beyond",
  width: 1920,
  height: 1080,
  video: {
    src: "/video/hero-720.mp4",
    srcLarge: "/video/hero-1080.mp4",
    poster: "/images/hero-poster-v2.jpg",
  },
};

export const discover = {
  hills: {
    src: "/images/hero.jpg",
    alt: "Aerial view of a forested island wrapped in turquoise lagoon water on the Cambodian coast",
    width: 2800,
    height: 1575,
  },
  boat: {
    src: "/images/discover-boat.jpg",
    alt: "A small fishing boat alone on a flat, silver sea",
    width: 1800,
    height: 1200,
  },
  river: {
    src: "/images/discover-river.jpg",
    alt: "A fisherman steering a wooden longtail boat along a palm-lined river",
    width: 1800,
    height: 1200,
  },
} satisfies Record<string, Photo>;

export type GalleryItem = Photo & { note: string; size: "xl" | "lg" | "md" | "sm"; offset: number; video?: Video };

export const ocean: GalleryItem[] = [
  {
    src: "/images/ocean-pier.jpg",
    alt: "A long wooden pier running out over glassy turquoise shallows",
    width: 2400,
    height: 1129,
    note: "glass water at the end of the pier",
    size: "xl",
    offset: 0,
  },
  {
    src: "/images/ocean-pier-village-poster.jpg",
    alt: "Drone footage drifting over a fishing village pier, longtail boats scattered across the bay",
    width: 1280,
    height: 720,
    note: "the morning boats, from above",
    size: "lg",
    offset: -8,
    video: { src: "/video/ocean-pier-village.mp4", poster: "/images/ocean-pier-village-poster.jpg" },
  },
  {
    src: "/images/ocean-palms.jpg",
    alt: "Coconut palms leaning over a white beach and clear blue water",
    width: 2400,
    height: 1600,
    note: "palms leaning toward the tide",
    size: "md",
    offset: 7,
  },
  {
    src: "/images/ocean-open-sea-poster.jpg",
    alt: "Drone footage gliding out over calm open sea past two wooden jetties",
    width: 1280,
    height: 720,
    note: "and then just sea",
    size: "xl",
    offset: -3,
    video: { src: "/video/ocean-open-sea.mp4", poster: "/images/ocean-open-sea-poster.jpg" },
  },
  {
    src: "/images/ocean-stilts.jpg",
    alt: "Wooden houses on stilts and moored fishing boats beside a green headland",
    width: 2400,
    height: 1600,
    note: "houses on stilts, boats at the door",
    size: "sm",
    offset: -10,
  },
  {
    src: "/images/ocean-dusk.jpg",
    alt: "A low sun setting over gentle waves in a pink and orange sky",
    width: 2400,
    height: 1600,
    note: "last light on the gulf",
    size: "md",
    offset: 5,
  },
];

export type Destination = {
  id: string;
  name: string;
  alias?: string;
  locator: string;
  description: string;
  details: { label: string; text: string }[];
  photo: Photo;
  /** position on the hand-drawn map (viewBox 600 x 680) */
  pin: { x: number; y: number; label?: "left" | "right" };
  note: string;
};

/** Ordered roughly north to south, the way a boat would trace the coast. */
export const destinations: Destination[] = [
  {
    id: "koh-yor",
    name: "Koh Yor",
    locator: "Coast west of Koh Kong town",
    description:
      "The stretch of shore just outside town where people come in the late afternoon: a long beach facing the Gulf of Thailand, grilled seafood, and the sun dropping into the water.",
    details: [
      { label: "Best at", text: "Sunset, when the shallows turn pink and the stalls light their grills." },
      { label: "Getting there", text: "A short ride by tuk-tuk or motorbike from Koh Kong town." },
    ],
    photo: {
      src: "/images/dest-koh-yor.jpg",
      alt: "A fishing boat silhouetted on a calm sea under a pink evening sky",
      width: 2400,
      height: 1600,
    },
    pin: { x: 112, y: 128, label: "left" },
    note: "sunset, every day",
  },
  {
    id: "peam-krasaop",
    name: "Peam Krasaop",
    alias: "Wildlife Sanctuary",
    locator: "Mangroves south of Koh Kong town",
    description:
      "A protected mangrove forest crossed by a raised boardwalk and a swaying suspension bridge. Climb the lookout tower and the canopy runs green all the way to the sea.",
    details: [
      { label: "Look for", text: "Egrets and kingfishers along the channels, crabs on the mud at low tide." },
      { label: "Getting there", text: "A short drive from town; boats also run through the channels." },
    ],
    photo: {
      src: "/images/dest-peam-krasaop.jpg",
      alt: "View from a lookout tower over a suspension bridge and dense mangrove forest beside a river",
      width: 2400,
      height: 1350,
    },
    pin: { x: 162, y: 180 },
    note: "the bridge sways a little",
  },
  {
    id: "koh-kong-island",
    name: "Koh Kong Island",
    locator: "Offshore, southwest of the mainland",
    description:
      "Cambodia's largest island. Its western shore is a chain of quiet beaches, rocks and clear water backed by forest, with nothing much to do but swim.",
    details: [
      { label: "Best for", text: "Empty beaches, swimming in the shallows, a lazy lunch on the sand." },
      { label: "Getting there", text: "By boat from Koh Kong town, usually as a day trip." },
    ],
    photo: {
      src: "/images/dest-koh-kong-island.jpg",
      alt: "Smooth boulders scattered across a white beach in front of tall green forest on Koh Kong Island",
      width: 2400,
      height: 1600,
    },
    pin: { x: 150, y: 300 },
    note: "bring snacks, there are no shops",
  },
  {
    id: "tatai-river",
    name: "Tatai River",
    locator: "Inland, in the Cardamom foothills",
    description:
      "A wide, dark river that flows out of the Cardamom Mountains, lined with forest and a few floating lodges. Upstream, the water tumbles over the rocks of Tatai waterfall.",
    details: [
      { label: "Best for", text: "Kayaking at dawn, swimming in the river, listening to the forest at night." },
      { label: "Getting there", text: "East of Koh Kong town along the main road, then by boat upriver." },
    ],
    photo: {
      src: "/images/dest-tatai.jpg",
      alt: "The wide Tatai River curving between forested hills under a soft grey sky",
      width: 2400,
      height: 1357,
    },
    pin: { x: 300, y: 150 },
    note: "kayak at 6am, worth it",
  },
  {
    id: "koh-sdach",
    name: "Koh Sdach",
    alias: "King Island",
    locator: "Far south, off the Botum Sakor coast",
    description:
      "A small island fishing community at the heart of its own archipelago. Wooden houses lean over the water, boats crowd the pier, and the reefs around the neighbouring islets are some of the coast's best.",
    details: [
      { label: "Best for", text: "Village life on the water, snorkelling and diving around the outer islets." },
      { label: "Getting there", text: "By boat from the mainland coast to the south of the province." },
    ],
    photo: {
      src: "/images/dest-koh-sdach.jpg",
      alt: "Wooden stilt houses standing in calm water on the Cambodian coast",
      width: 2400,
      height: 1605,
    },
    pin: { x: 490, y: 621, label: "left" },
    note: "the edge of the map",
  },
];

export type NaturePanel = {
  id: string;
  word: string;
  line: string;
  note: string;
  photo: Photo;
  layout: "full" | "split" | "split-left";
  /** object-position for the photo crop, e.g. "30% 50%" */
  focus?: string;
  inset?: Photo & { caption: string };
};

export const nature: NaturePanel[] = [
  {
    id: "rainforest",
    word: "Rainforest",
    line: "The Cardamom Mountains hold one of the largest rainforests left in mainland Southeast Asia, home to elephants, gibbons and hornbills.",
    note: "listen: gibbons at dawn",
    photo: {
      src: "/images/nature-stung-proat.jpg",
      alt: "Aerial view of a river cutting through unbroken rainforest in the Cardamom Mountains",
      width: 2400,
      height: 1799,
    },
    layout: "full",
  },
  {
    id: "wildlife",
    word: "Wildlife",
    line: "Kingfishers, egrets and herons hunt the mangrove channels; offshore, dolphins surface in the bays, and hornbills and gibbons keep to the forest above.",
    note: "a flash of blue, then gone",
    photo: {
      src: "/images/nature-kingfisher.jpg",
      alt: "A common kingfisher with orange breast and turquoise back perched on a branch",
      width: 2400,
      height: 1600,
    },
    layout: "split-left",
    focus: "56% 55%",
  },
  {
    id: "mangroves",
    word: "Mangroves",
    line: "Where fresh water meets salt, mangrove forests knot the coastline together, sheltering fish, crabs and the birds that hunt them.",
    note: "egrets fishing at low tide",
    photo: {
      src: "/images/nature-mangrove-aerial.jpg",
      alt: "Aerial view of dense green mangrove forest threaded with pale tidal channels",
      width: 2400,
      height: 1350,
    },
    layout: "full",
    inset: {
      src: "/images/nature-mangrove.jpg",
      alt: "A still channel winding through mangrove roots in Koh Kong",
      width: 2280,
      height: 1541,
      caption: "a channel in the Koh Kong mangroves",
    },
  },
  {
    id: "waterfalls",
    word: "Waterfalls",
    line: "After the rains, the rivers drop through the hills in white water, pool among the rocks, then carry on toward the sea.",
    note: "cold water, warm rocks",
    photo: {
      src: "/images/nature-waterfall.jpg",
      alt: "White water cascading down dark rock steps surrounded by forest",
      width: 1600,
      height: 2400,
    },
    layout: "split",
  },
  {
    id: "rivers",
    word: "River to Sea",
    line: "From the mountains, rivers wind through forest and mangrove before they open into the Gulf of Thailand.",
    note: "every bend ends at the sea",
    photo: {
      src: "/images/nature-cardamom.jpg",
      alt: "A river looping in tight meanders through deep green forest seen from above",
      width: 2400,
      height: 1799,
    },
    layout: "full",
  },
];


export const finale: Photo = {
  src: "/images/final-sunset.jpg",
  alt: "A small boat pulled up on the shore as a fiery orange sun sets over the sea",
  width: 2800,
  height: 1694,
};

export type Credit = {
  file: string;
  author: string;
  source: "Unsplash" | "Wikimedia Commons" | "Pexels";
  license: string;
  url: string;
  location: string;
  verified: boolean;
};

export const credits: Credit[] = [
  { file: "hero-poster-v2.jpg + video/hero-*.mp4", author: "Ratana Donlee", source: "Pexels", license: "Pexels License", url: "https://www.pexels.com/video/8426080/", location: "Cambodian coast, location not specified (not confirmed as Koh Kong)", verified: false },
  { file: "ocean-pier-village-poster.jpg + video/ocean-pier-village.mp4", author: "Ratana Donlee", source: "Pexels", license: "Pexels License", url: "https://www.pexels.com/video/8426070/", location: "Cambodian coast, likely Koh Rong (not Koh Kong)", verified: false },
  { file: "ocean-open-sea-poster.jpg + video/ocean-open-sea.mp4", author: "Ratana Donlee", source: "Pexels", license: "Pexels License", url: "https://www.pexels.com/video/8426082/", location: "Cambodian coast (not specified)", verified: false },
  { file: "nature-kingfisher.jpg", author: "Charles J. Sharp", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Common_kingfisher_(Alcedo_atthis_bengalensis)_female_Prek_Toal.jpg", location: "Prek Toal, Cambodia (not Koh Kong)", verified: true },
  { file: "hero.jpg", author: "chen sithyfong", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/ImJi9xfHW20", location: "Cambodian coast (not specified)", verified: false },
  { file: "discover-boat.jpg", author: "Monineath Horn", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/y76DTNzoW8U", location: "Koh Kong (photographer's tag)", verified: false },
  { file: "discover-river.jpg", author: "Bram Wouters", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/CgdmYk4z4SI", location: "Koh Kong (photographer's tag)", verified: false },
  { file: "ocean-pier.jpg", author: "allPhoto Bangkok", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/XRVJIMsXc1A", location: "Cambodian islands (not specified)", verified: false },
  { file: "ocean-stilts.jpg", author: "SAM sokkolinmony", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/vqopyOa64pc", location: "Cambodian islands (not specified)", verified: false },
  { file: "ocean-palms.jpg", author: "allPhoto Bangkok", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/_JX0tFpuWmY", location: "Cambodian islands (not specified)", verified: false },
  { file: "ocean-dusk.jpg", author: "Monineath Horn", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/zc_m_dltbG8", location: "Koh Kong (photographer's tag)", verified: false },
  { file: "dest-koh-yor.jpg", author: "Monineath Horn", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/T8KN7b1SKQw", location: "Koh Kong (photographer's tag); stand-in for Koh Yor", verified: false },
  { file: "dest-peam-krasaop.jpg", author: "Vanna 0885599228", source: "Wikimedia Commons", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/Category:Koh_Kong_Province", location: "Peam Krasaop mangroves, Koh Kong", verified: true },
  { file: "dest-koh-kong-island.jpg", author: "Christiane Bender", source: "Wikimedia Commons", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:2015_0319_174425_KohKongIsland_Strandidylle.jpg", location: "Koh Kong Island", verified: true },
  { file: "dest-tatai.jpg", author: "Wikirictor", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Tatai_River,_Cambodia.jpg", location: "Tatai River", verified: true },
  { file: "dest-koh-sdach.jpg", author: "Monineath Horn", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/SnWzULdfgeA", location: "Koh Kong (photographer's tag); stand-in for Koh Sdach", verified: false },
  { file: "nature-stung-proat.jpg", author: "Andyb3947", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Stung_Proat_Cardamom_Mountains.jpg", location: "Stung Proat, Cardamom Mountains", verified: true },
  { file: "nature-mangrove-aerial.jpg", author: "Chris Grant", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/g7XinRdfM9w", location: "Mangrove forest (not specified)", verified: false },
  { file: "nature-mangrove.jpg", author: "Wikirictor", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Koh_Kong_mangrove_forest.jpg", location: "Koh Kong mangrove forest", verified: true },
  { file: "nature-waterfall.jpg", author: "Kimo Chee", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/DKqrqOWLYbs", location: "Waterfall (not specified)", verified: false },
  { file: "nature-cardamom.jpg", author: "Andyb3947", source: "Wikimedia Commons", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cardamom_Mountains_Cambodia.jpg", location: "Cardamom Mountains", verified: true },
  { file: "final-sunset.jpg", author: "allPhoto Bangkok", source: "Unsplash", license: "Unsplash License", url: "https://unsplash.com/photos/M952pnczYGA", location: "Koh Kong (search tag)", verified: false },
];
