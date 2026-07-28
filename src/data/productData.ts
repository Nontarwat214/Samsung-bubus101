import { ColorVariant, StorageOption, FeatureHighlight, UseCase, StoreLocation, TradeInDevice } from '../types';

import heroImg from '../assets/images/s24_ultra_hero_1785242195954.jpg';
import cameraImg from '../assets/images/s24_camera_module_1785242205641.jpg';
import creatorImg from '../assets/images/s24_creators_lifestyle_1785242216607.jpg';

export const COLOR_VARIANTS: ColorVariant[] = [
  {
    id: 'gray',
    name: 'Titanium Gray',
    hex: '#7E8287',
    accentGlow: 'rgba(126, 130, 135, 0.4)',
    badge: 'Signature',
    image: heroImg
  },
  {
    id: 'black',
    name: 'Titanium Black',
    hex: '#282B30',
    accentGlow: 'rgba(70, 75, 85, 0.4)',
    badge: 'Stealth',
    image: heroImg
  },
  {
    id: 'violet',
    name: 'Titanium Violet',
    hex: '#6B5B95',
    accentGlow: 'rgba(168, 85, 247, 0.5)',
    badge: 'Galaxy AI Exclusive',
    image: heroImg
  },
  {
    id: 'yellow',
    name: 'Titanium Yellow',
    hex: '#D4AF37',
    accentGlow: 'rgba(212, 175, 55, 0.4)',
    badge: 'Warm Metallic',
    image: heroImg
  }
];

export const STORAGE_OPTIONS: StorageOption[] = [
  {
    capacity: '256 GB',
    priceTHB: 46900,
    perks: ['12GB LPDDR5X RAM', 'Free Storage Upgrade to 512GB (Limited Pre-Order Offer)']
  },
  {
    capacity: '512 GB',
    priceTHB: 52900,
    originalPriceTHB: 58900,
    perks: ['12GB LPDDR5X RAM', 'Bonus Samsung Care+ 1 Year Included']
  },
  {
    capacity: '1 TB',
    priceTHB: 62900,
    originalPriceTHB: 68900,
    perks: ['12GB LPDDR5X RAM', 'Exclusive VIP Priority Support & Free Case']
  }
];

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'ai',
    title: 'Galaxy AI',
    iconName: 'Sparkles',
    subtitle: 'A New Era of Mobile Intelligence',
    description: 'Transform how you search, communicate, and create with intuitive AI built into every interaction.',
    bullets: [
      'Circle to Search: Simply circle any image or text to search instantly with Google.',
      'Live Translate: Real-time 2-way voice & text translation during phone calls.',
      'Generative Photo Editing: Relocate, resize, or remove unwanted objects seamlessly.'
    ],
    gradient: 'from-purple-500/20 via-pink-500/20 to-violet-600/20'
  },
  {
    id: 'camera',
    title: '200MP Camera System',
    iconName: 'Camera',
    subtitle: 'Pro-grade Quad Tele System',
    description: 'Capture unparalleled detail with 200MP resolution and AI-enhanced Space Zoom that shines day and night.',
    bullets: [
      '100x Space Zoom: Crisp, stabilized telephoto photos from epic distances.',
      'Nightography Zoom: Brighter, noise-free shots even in low-light night concerts.',
      '8K Video Recording: Studio-quality video at 30fps with Super Steady optical stabilization.'
    ],
    gradient: 'from-blue-500/20 via-cyan-500/20 to-teal-500/20'
  },
  {
    id: 'spen',
    title: 'Built-in S Pen',
    iconName: 'PenTool',
    subtitle: 'Precision Tool for Creators',
    description: 'Write, sketch, navigate, and control your device with pinpoint accuracy and paper-like responsiveness.',
    bullets: [
      'Precision Drawing: 4,096 pressure sensitivity levels for natural digital sketching.',
      'Instant Note-Taking: Screen-off memos and instant handwriting-to-text conversion.',
      'Remote Camera Trigger: Click the S Pen button from a distance to snap hands-free photos.'
    ],
    gradient: 'from-pink-500/20 via-rose-500/20 to-amber-500/20'
  },
  {
    id: 'performance',
    title: 'Snapdragon 8 Gen 3 & Titanium Armor',
    iconName: 'Cpu',
    subtitle: 'Uncompromising Power & Durability',
    description: 'Built with a lightweight titanium shield and ultra-fast processor engineered for hardcore gaming and heavy workloads.',
    bullets: [
      'Snapdragon 8 Gen 3 for Galaxy: Real-time hardware ray tracing for immersive graphics.',
      'Titanium Armor Frame: 56% stronger exterior shield resisting drops and scratch impacts.',
      '1.9x Larger Vapor Chamber: Sustained peak performance without thermal throttling.'
    ],
    gradient: 'from-amber-500/20 via-orange-500/20 to-red-500/20'
  }
];

export const USE_CASES: UseCase[] = [
  {
    id: 'creators',
    role: 'For Content Creators',
    headline: 'Edit photos instantly with AI Generative Edit & shoot cinematic 8K reels.',
    targetAudience: 'Vloggers, Photographers, Visual Artists & Designers',
    description: 'Transform raw footage into viral masterpieces on the fly. Fix composition, erase background distractions, and record ultra-crisp 200MP photos ready for instant social media publication.',
    keyFeatures: [
      'Generative Edit object removal & background expansion',
      '8K 30fps video recording with optical steady stabilization',
      'ProVIS AI Engine for true-to-life skin tones and contrast'
    ],
    image: creatorImg,
    interactiveType: 'generative-edit'
  },
  {
    id: 'professionals',
    role: 'For Professionals & Students',
    headline: 'Summarize long articles & translate lectures seamlessly in real-time.',
    targetAudience: 'University Students, Researchers, Founders & Executives',
    description: 'Stay ahead of assignments and global business calls. Auto-format lecture notes into bullet summaries, transcribe recorded audio with speaker tags, and translate PDF papers instantly.',
    keyFeatures: [
      'Note Assist: Auto-format, summarize, and translate class notes',
      'Transcript Assist: Speech-to-text with multi-speaker identification',
      'Live Translate: Break language barriers on international voice calls'
    ],
    image: heroImg,
    interactiveType: 'note-assist'
  },
  {
    id: 'power-users',
    role: 'For Power Users',
    headline: 'All-day 5000mAh battery life & hardware Ray-Tracing gaming performance.',
    targetAudience: 'Gamers, Tech Enthusiasts, Remote Workers & Multitaskers',
    description: 'Engineered for non-stop action. Enjoy up to 30 hours of continuous video playback, ultra-smooth 120Hz display with 2600 nits brightness under direct Thai sunlight, and effortless S Pen multitasking.',
    keyFeatures: [
      'Corning Gorilla Armor: 75% glare reduction outdoors',
      '5000mAh Intelligent Battery with 45W Fast Charging',
      'Ray Tracing graphics engine for console-grade mobile gaming'
    ],
    image: cameraImg,
    interactiveType: 'power-gaming'
  }
];

export const SPECS_LIST = [
  { label: 'Display', value: '6.8" Flat Quad HD+ Dynamic AMOLED 2X' },
  { label: 'Refresh Rate', value: '1Hz - 120Hz Adaptive Vision Booster' },
  { label: 'Peak Brightness', value: '2,600 nits (75% glare reduction with Gorilla Armor)' },
  { label: 'Processor', value: 'Snapdragon® 8 Gen 3 Mobile Platform for Galaxy' },
  { label: 'RAM / Storage', value: '12GB RAM + 256GB / 512GB / 1TB ROM' },
  { label: 'Rear Camera System', value: '200MP Main + 50MP (5x Opt) + 10MP (3x Opt) + 12MP Ultra-Wide' },
  { label: 'Front Camera', value: '12MP Dual Pixel AF with AI Portrait' },
  { label: 'Space Zoom', value: '100x Digital Zoom with AI Tele OIS' },
  { label: 'Battery & Charging', value: '5,000 mAh (Up to 30h video) | 45W Fast Charge' },
  { label: 'Frame Material', value: 'Grade 2 Titanium Alloy Armor Frame' },
  { label: 'Water Resistance', value: 'IP68 Dust and Water Resistant (1.5m up to 30 mins)' },
  { label: 'Stylus', value: 'Integrated S Pen with BLE Remote Control' }
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'siam-paragon',
    name: 'Samsung Experience Store - Siam Paragon',
    city: 'Bangkok',
    address: '2nd Floor, Siam Paragon Shopping Center, Rama I Rd, Pathum Wan',
    phone: '02-610-9000',
    hours: '10:00 AM - 10:00 PM',
    status: 'Open Now'
  },
  {
    id: 'centralworld',
    name: 'Samsung Flagship Store - CentralWorld',
    city: 'Bangkok',
    address: '4th Floor, CentralWorld, Ratchadamri Rd, Pathum Wan',
    phone: '02-646-1800',
    hours: '10:00 AM - 10:00 PM',
    status: 'Open Now'
  },
  {
    id: 'emquartier',
    name: 'Samsung Experience Store - EmQuartier',
    city: 'Bangkok',
    address: '3rd Floor, The EmQuartier, Sukhumvit Rd, Watthana',
    phone: '02-269-1000',
    hours: '10:00 AM - 9:30 PM',
    status: 'Open Now'
  },
  {
    id: 'chiangmai',
    name: 'Samsung Experience Store - Central Festival Chiang Mai',
    city: 'Chiang Mai',
    address: '3rd Floor, Central Festival Chiang Mai, Superhighway Rd',
    phone: '053-998-900',
    hours: '10:30 AM - 9:00 PM',
    status: 'Open Now'
  },
  {
    id: 'phuket',
    name: 'Samsung Experience Store - Central Floresta Phuket',
    city: 'Phuket',
    address: '2nd Floor, Central Floresta Phuket, Vichitsongkram Rd',
    phone: '076-602-000',
    hours: '10:00 AM - 10:00 PM',
    status: 'Open Now'
  }
];

export const TRADE_IN_DEVICES: TradeInDevice[] = [
  { brand: 'Samsung', model: 'Galaxy S23 Ultra (512GB)', maxDiscountTHB: 22000 },
  { brand: 'Samsung', model: 'Galaxy S22 Ultra (256GB)', maxDiscountTHB: 15500 },
  { brand: 'Samsung', model: 'Galaxy Z Fold 4 (512GB)', maxDiscountTHB: 18000 },
  { brand: 'Apple', model: 'iPhone 14 Pro Max (256GB)', maxDiscountTHB: 21000 },
  { brand: 'Apple', model: 'iPhone 13 Pro (128GB)', maxDiscountTHB: 13000 },
  { brand: 'Other', model: 'Other Smartphone Brand', maxDiscountTHB: 8000 }
];
