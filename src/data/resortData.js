export const RESORT_INFO = {
  name: "Udai Nature Valley Resort",
  shortName: "Udai Nature Valley",
  location: "Udaipur, Rajasthan, India",
  tagline: "Find Your Quiet Among the Aravallis.",
  subtagline: "A peaceful retreat surrounded by nature, warm architecture, and the quieter rhythm of Udaipur.",
  phonePlaceholder: "+91 98290 XXXXX / +91 294 XXXXXXX",
  emailPlaceholder: "reservations@udainaturevalley.com",
  addressPlaceholder: "Near Aravalli Valley Hills, Kodiyat Road, Udaipur, Rajasthan 313001, India",
  whatsappPlaceholder: "https://wa.me/919829000000?text=Hello%20Udai%20Nature%20Valley%20Resort,%20I%20would%20like%20to%20enquire%20about%20room%20availability.",
};

export const HERO_SLIDES = [
  {
    id: 1,
    image: "/images/resort-scenic-hills.jpg",
    title: "Udai Nature Valley Resort",
    subtitle: "UDAIPUR · RAJASTHAN",
    heading: "Find Your Quiet Among the Aravallis.",
    caption: "Nestled in the lush lap of the green hills of Udaipur."
  },
  {
    id: 2,
    image: "/images/villa-heritage-yellow.jpg",
    title: "Heritage Mewar Architecture",
    subtitle: "BOUTIQUE HOSPITALITY",
    heading: "Where Tradition Meets Natural Tranquility.",
    caption: "Warm yellow arches, open lawns, and serene mountain vistas."
  },
  {
    id: 3,
    image: "/images/reception-entrance.jpg",
    title: "Quiet Evenings & Warm Lights",
    subtitle: "EVENING AMBIANCE",
    heading: "An Unhurried Escape in Rajasthan.",
    caption: "Gentle hill breezes and warm hospitality under open skies."
  }
];

export const ROOMS_DATA = [
  {
    id: "aravalli-view-suite",
    slug: "aravalli-view-suite",
    name: "Aravalli Hill View Suite",
    tagline: "Uninterrupted vistas of green peaks and peaceful morning sunlight.",
    image: "/images/resort-scenic-hills.jpg",
    secondaryImage: "/images/villa-heritage-yellow.jpg",
    description: "Designed to connect guests directly with Udaipur's natural landscape. Featuring large windows looking out onto the Aravalli hills, heritage-inspired furnishings, and a spacious seating alcove.",
    features: ["Aravalli Mountain Vistas", "King Bed / Twin Setup", "Private Seating Lounge", "Attached Modern Bath", "Quiet Nature Ambience"],
    amenities: ["Air Conditioning", "Complimentary Water & Tea Service", "Attached Bath with Hot Water", "Daily Housekeeping", "Lawn & Garden Access"],
    idealFor: "Couples & solo travelers seeking stillness",
  },
  {
    id: "heritage-villa-room",
    slug: "heritage-villa-room",
    name: "Heritage Mewar Villa Room",
    tagline: "Classic Rajasthani yellow facade with direct garden access.",
    image: "/images/villa-heritage-yellow.jpg",
    secondaryImage: "/images/reception-entrance.jpg",
    description: "Situated within our yellow villa structure, these rooms combine traditional Mewari arch details with contemporary comfort. Step right outside onto manicured green lawns surrounded by trees.",
    features: ["Direct Lawn & Courtyard Access", "Heritage Jharokha Architectural Motifs", "Warm Timber & Stone Accents", "En-Suite Bathroom"],
    amenities: ["Air Conditioning", "Flat Screen TV", "Tea/Coffee Maker", "Garden Seating", "Room Service Available"],
    idealFor: "Families & travelers wanting open space",
  },
  {
    id: "deluxe-garden-cottage",
    slug: "deluxe-garden-cottage",
    name: "Deluxe Garden View Room",
    tagline: "Comfortable, quiet accommodation nestled amidst resort greenery.",
    image: "/images/reception-entrance.jpg",
    secondaryImage: "/images/dining-indoor.jpg",
    description: "A calm sanctuary offering a balance of privacy and natural beauty. Surrounded by mature trees and mountain outlines, perfect for relaxing after exploring Udaipur.",
    features: ["Garden & Hill Outlook", "Comfortable Bedding", "Warm Evening Lighting", "Private Entrance"],
    amenities: ["Air Conditioning", "Room Dining Service", "Clean Linen & Towels", "Hot Water Supply", "Free Wi-Fi in Public Areas"],
    idealFor: "Short stays & weekend nature getaways",
  }
];

export const EXPERIENCES_DATA = [
  {
    id: "wake-to-hills",
    number: "01",
    title: "Wake to the Hills",
    subtitle: "MORNING AT THE RESORT",
    description: "Start your morning with fresh mountain air, quiet cup of tea on the lawns, and birdsong echoing across the Aravalli valley.",
    image: "/images/resort-scenic-hills.jpg"
  },
  {
    id: "quiet-evenings",
    number: "02",
    title: "Quiet Lawn Evenings",
    subtitle: "UNWIND UNDER THE STARS",
    description: "As dusk falls over Udaipur, relax in our open-air garden under warm fairy lights and cool hill breezes.",
    image: "/images/resort-lawn-night.jpg"
  },
  {
    id: "mewar-hospitality",
    number: "03",
    title: "Mewari Hospitality & Dining",
    subtitle: "AUTHENTIC LOCAL FLAVORS",
    description: "Savor freshly cooked North Indian and Rajasthani delicacies inside our rattan-adorned indoor dining room or out on the lawn.",
    image: "/images/dining-indoor.jpg"
  },
  {
    id: "discover-udaipur",
    number: "04",
    title: "Discover Udaipur's Lakes",
    subtitle: "HERITAGE & NATURE",
    description: "Located within convenient reach of Lake Pichola, Fateh Sagar, and Sajjangarh Monsoon Palace, returning always to serenity.",
    image: "/images/villa-heritage-yellow.jpg"
  }
];

export const DINING_DATA = {
  title: "Good food. No rush.",
  subtitle: "DINING AT UDAI NATURE VALLEY",
  description: "Whether enjoying breakfast inside our warm indoor dining hall with traditional stone marble floors and woven cane seating, or having an evening dinner under the stars on the green lawn, dining here is meant to be relaxed and satisfying.",
  indoorImage: "/images/dining-indoor.jpg",
  outdoorImage: "/images/resort-lawn-night.jpg",
  highlights: [
    { title: "Indoor Restaurant", desc: "Cozy indoor seating with traditional marble flooring and woven cane chairs." },
    { title: "Open-Air Lawn Dining", desc: "Dine outdoors on our garden lawn under the evening sky surrounded by trees." },
    { title: "Fresh Local Comfort", desc: "Wholesome meals prepared fresh with warm Rajasthani hospitality." }
  ]
};

export const GALLERY_ITEMS = [
  { id: 1, title: "Resort & Aravalli Hills", category: "RESORT", image: "/images/resort-scenic-hills.jpg", span: "col-span-12 md:col-span-8 row-span-2" },
  { id: 2, title: "Yellow Heritage Villa", category: "RESORT", image: "/images/villa-heritage-yellow.jpg", span: "col-span-12 md:col-span-4 row-span-1" },
  { id: 3, title: "Indoor Dining Restaurant", category: "DINING", image: "/images/dining-indoor.jpg", span: "col-span-12 md:col-span-4 row-span-1" },
  { id: 4, title: "Reception Entrance Evening", category: "RESORT", image: "/images/reception-entrance.jpg", span: "col-span-12 md:col-span-6 row-span-1" },
  { id: 5, title: "Night Lawn & Outdoor Setup", category: "DINING", image: "/images/resort-lawn-night.jpg", span: "col-span-12 md:col-span-6 row-span-1" },
  { id: 6, title: "Villa Lawns & Sitting Area", category: "SURROUNDINGS", image: "/images/villa-heritage-yellow.jpg", span: "col-span-12 md:col-span-6 row-span-1" },
  { id: 7, title: "Aravalli Mountain Panorama", category: "SURROUNDINGS", image: "/images/resort-scenic-hills.jpg", span: "col-span-12 md:col-span-6 row-span-1" }
];

export const UDAIPUR_ATTRACTIONS = [
  {
    name: "City Palace, Udaipur",
    category: "HERITAGE PALACE",
    desc: "The monumental palace complex overlooking Lake Pichola, showcasing centuries of Mewar history and architecture.",
    image: "/images/villa-heritage-yellow.jpg"
  },
  {
    name: "Lake Pichola",
    category: "LAKES & BOAT RIDES",
    desc: "Udaipur's iconic freshwater lake surrounded by palaces, ghats, and backdrop of green hills.",
    image: "/images/resort-scenic-hills.jpg"
  },
  {
    name: "Fateh Sagar Lake",
    category: "SCENIC PROMENADE",
    desc: "A beautiful lake surrounded by mountains, popular for sunset walks and peaceful motorboat rides.",
    image: "/images/reception-entrance.jpg"
  },
  {
    name: "Sajjangarh Monsoon Palace",
    category: "MOUNTAIN VIEWPOINT",
    desc: "Perched high on a hill overlooking the Aravalli range and Udaipur lakes, offering panoramic sunset views.",
    image: "/images/resort-scenic-hills.jpg"
  }
];

export const GUEST_REVIEWS = [
  {
    id: 1,
    quote: "A peaceful oasis just outside the main city hustle. Waking up to the green Aravalli hills in front of us made our Udaipur trip truly relaxing. The food and staff warmth were exceptional.",
    author: "Rohan & Priya Sharma",
    location: "Mumbai, Maharashtra",
    stayType: "Couples Getaway"
  },
  {
    id: 2,
    quote: "The yellow villa architecture and open green lawns gave our family ample room to relax. Dining outdoors at night under the warm lights was unforgettable.",
    author: "Vikramaditya Mehta",
    location: "Ahmedabad, Gujarat",
    stayType: "Family Vacation"
  },
  {
    id: 3,
    quote: "If you want to experience the calm, natural side of Udaipur while staying close to the sights, Udai Nature Valley Resort is the perfect choice.",
    author: "Ananya Deshmukh",
    location: "Pune, Maharashtra",
    stayType: "Weekend Traveller"
  }
];

export const FAQ_DATA = [
  {
    category: "Booking & Reservations",
    items: [
      {
        question: "How can I check room availability at Udai Nature Valley Resort?",
        answer: "You can submit an enquiry via our Check Availability button or Enquiry Form, or directly connect with our front desk via call or WhatsApp. We will promptly confirm availability and room options."
      },
      {
        question: "What details are required for booking?",
        answer: "We require your check-in date, check-out date, number of guests (adults & children), contact phone number, and a valid government ID upon check-in."
      }
    ]
  },
  {
    category: "Stay & Property Details",
    items: [
      {
        question: "Where is Udai Nature Valley Resort located in Udaipur?",
        answer: "The resort is located in the scenic valley area of Udaipur surrounded by the green Aravalli hills, offering a quiet nature retreat while keeping major Udaipur sights accessible."
      },
      {
        question: "Are rooms equipped with air conditioning and attached bathrooms?",
        answer: "Yes, our rooms feature air conditioning, attached modern bathrooms with hot water supply, comfortable bedding, and natural hill or garden outlooks."
      }
    ]
  },
  {
    category: "Dining & Food",
    items: [
      {
        question: "Does the resort have an in-house restaurant?",
        answer: "Yes! We have an indoor dining restaurant as well as open-air lawn dining setups where guests can enjoy freshly prepared North Indian and regional dishes."
      }
    ]
  },
  {
    category: "Policies & Contact",
    items: [
      {
        question: "How do I reach the resort from Udaipur Railway Station or Airport?",
        answer: "Local taxis, auto-rickshaws, and private cabs connect Udaipur station and Maharana Pratap Airport directly to the resort. Contact our desk for exact location assistance."
      }
    ]
  }
];
