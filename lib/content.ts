export type Room = {
  name: string;
  image: string;
  alt: string;
  summary: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    name: "Luxury Suites",
    image: "room-luxury",
    alt: "Luxury Suite bedroom with natural textures and garden light",
    summary: "Two private garden suites with their own villa, swimming pool, lounge, kitchen and outdoor space.",
    features: ["Private swimming pool", "Indoor-outdoor en-suite", "Garden lounge and kitchen"],
  },
  {
    name: "Boutique Studio Apartments",
    image: "room-studio",
    alt: "Boutique Studio Apartments surrounded by tropical gardens",
    summary: "Six light-filled apartments for private or shared stays, with views towards the Yoga Shala and Mount Batur.",
    features: ["Up to three guests", "Kitchenette and air conditioning", "Large private en-suite"],
  },
  {
    name: "Boutique Garden Rooms",
    image: "room-garden",
    alt: "Boutique Garden Room surrounded by tropical greenery",
    summary: "Three calm single or double rooms with minimalist interiors and views across the tropical gardens.",
    features: ["Single or double beds", "Indoor-outdoor en-suite", "Tropical garden views"],
  },
  {
    name: "Boutique Rooms Villa",
    image: "room-villa",
    alt: "Five-bedroom Boutique Rooms Villa and tropical pool",
    summary: "Five unique bedrooms gathered around a generous open-air living space, garden and swimming pool.",
    features: ["Flexible shared arrangements", "Private open-air bathrooms", "Rooftop room with plunge pool"],
  },
];

export type Facility = {
  name: string;
  image: string;
  alt: string;
  description: string;
  detail: string;
};

export const facilities: Facility[] = [
  {
    name: "Open-air Shala",
    image: "wellness-shala",
    alt: "Open-air Yoga Shala at the heart of Holistic Horizon",
    description: "A spacious practice pavilion at the heart of the property, equipped for yoga, movement and ecstatic dance.",
    detail: "Yoga equipment and surround sound. Space for up to 50 guests",
  },
  {
    name: "Garden Platform",
    image: "wellness-platform",
    alt: "Open-air garden platform for yoga and meditation",
    description: "An elevated open-air platform overlooking the gardens for yoga, meditation, breathwork and small gatherings.",
    detail: "Mats, blocks, straps and bolsters included",
  },
  {
    name: "Private Studio",
    image: "wellness-studio",
    alt: "Private air-conditioned wellness studio",
    description: "A quiet, adaptable studio for practice, theory classes, meditation and breathwork.",
    detail: "Air conditioning, privacy and sound system. Up to 30 guests",
  },
  {
    name: "Sound Dome",
    image: "wellness-dome",
    alt: "Holistic Horizon Sound Dome with hand-engraved stone floor",
    description: "An intimate space created for acoustic resonance, sound healing and intentional practice beneath a constellation roof.",
    detail: "Hand-engraved flower of life stone floor",
  },
];

export type Experience = {
  name: string;
  image: string;
  alt: string;
  description: string;
};

export const inHouseExperiences: Experience[] = [
  { name: "Body-based psychotherapy", image: "practice-psychotherapy", alt: "Body-based psychotherapy session", description: "Talk therapy, movement and breathwork reconnect mind, body and emotions." },
  { name: "Breathwork", image: "practice-breathwork", alt: "Guided breathwork practice in Bali", description: "Conscious breathing practices support emotional release, clarity and physical wellbeing." },
  { name: "Holistic nutrition", image: "practice-nutrition", alt: "Colourful holistic nutrition dishes", description: "Personalised, nutrient-dense food supports balance, vitality and long-term wellness." },
  { name: "Inner healing work", image: "practice-inner-work", alt: "Quiet inner healing session", description: "Guided emotional work brings awareness and compassion to old patterns and beliefs." },
  { name: "Sound healing", image: "practice-sound", alt: "Sound healing with therapeutic instruments", description: "Resonant instruments help settle the nervous system and restore a sense of balance." },
  { name: "Therapeutic bodywork", image: "practice-bodywork", alt: "Therapeutic bodywork and massage treatment", description: "Massage and hands-on therapies release tension, improve alignment and restore flow." },
  { name: "Yoga and movement", image: "practice-yoga", alt: "Yoga and mindful movement practice", description: "Gentle to dynamic practices build strength, flexibility, balance and body awareness." },
];

export const baliExperiences: Experience[] = [
  { name: "Rice terraces", image: "bali-ricefields", alt: "Bali rice terraces shaped by the subak irrigation system", description: "Walk through Tegalalang, Jatiluwih or quieter rural terraces shaped by the ancient subak system." },
  { name: "Hiking", image: "bali-hiking", alt: "Hiking through Bali's volcanic landscape", description: "Choose sunrise volcano climbs, tropical forest trails or peaceful crater-lake walks." },
  { name: "Flower offerings", image: "bali-offerings", alt: "Traditional Balinese canang sari flower offerings", description: "Discover the meaning and daily ritual of handcrafted canang sari offerings." },
  { name: "River rafting", image: "bali-rafting", alt: "River rafting through Bali's lush landscape", description: "Paddle the Ayung or Telaga Waja rivers past jungle, waterfalls and dramatic gorges." },
  { name: "Surfing and diving", image: "bali-ocean", alt: "Ocean waves at one of Bali's surf breaks", description: "Explore celebrated surf breaks or discover coral gardens, reef fish and tropical marine life." },
  { name: "Sacred temples", image: "bali-temples", alt: "Sacred Balinese temple architecture", description: "Visit temples set beside the sea, in the mountains, within forests or surrounded by water." },
  { name: "Kecak dance", image: "bali-kecak", alt: "Traditional Balinese Kecak dance performance", description: "Experience the rhythm, chanting and storytelling of Bali's iconic sunset performance." },
  { name: "Melukat ceremony", image: "bali-melukat", alt: "Balinese Melukat water purification ceremony", description: "Take part respectfully in a traditional purification ritual at a holy water temple." },
  { name: "Waterfalls", image: "bali-waterfalls", alt: "Waterfall surrounded by tropical Balinese forest", description: "Visit jungle cascades and natural pools, from Sekumpul to Tibumana and Tegenungan." },
];

export const galleryItems = [
  { image: "hero-shala", alt: "Holistic Horizon villa illuminated at dusk" },
  { image: "room-studio", alt: "Boutique Studio Apartments and tropical gardens" },
  { image: "room-villa", alt: "Open-plan Boutique Rooms Villa lounge" },
  { image: "food-table", alt: "Fresh plant-forward cuisine at Holistic Horizon" },
  { image: "wellness-platform", alt: "The Sound Dome nestled in the Bali landscape" },
];
