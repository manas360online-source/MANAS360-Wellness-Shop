import { Product } from './types';

// Helper for stable Unsplash URLs with specific crop settings for better visibility
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

// Sample Videos (Stable Google Storage Links)
const VIDEOS = {
  nature: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  calm: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  water: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  abstract: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
};

export const INITIAL_PRODUCTS: Product[] = [
  // --- HERBAL SUPPLEMENTS ---
  {
    id: 'p1',
    sku: 'HERB-001',
    name: 'Organic Ashwagandha Root',
    slug: 'organic-ashwagandha-root',
    category: 'Herbal Supplements',
    shortDescription: 'Stress relief and cortisol management.',
    fullDescription: 'Our premium Ashwagandha root extract is designed to help your body manage stress. Sourced from organic farms in India, this potent adaptogen supports adrenal health, restful sleep, and emotional balance.',
    price: 599,
    compareAtPrice: 799,
    stock: 50,
    images: [
      unsplash('1615485290382-441e4d049cb5'), // Spoon with herbal powder (Ashwagandha style)
      unsplash('1615484867822-6b99f36f9037'), // Roots/Ginger (Closest visual to Ashwagandha root)
      unsplash('1515543904379-3d757afe72e3')  // Natural texture
    ],
    video: VIDEOS.calm,
    specs: [
      { key: 'Form', value: 'Capsules' },
      { key: 'Count', value: '60' },
      { key: 'Dosage', value: '500mg' },
      { key: 'Organic', value: 'Yes' },
      { key: 'Origin', value: 'India' },
      { key: 'Benefit', value: 'Stress Relief' }
    ],
    rating: 4.8,
    reviews: 124,
    isBestseller: true,
    isActive: true
  },
  {
    id: 'p2',
    sku: 'HERB-002',
    name: 'Brahmi Focus Enhancer',
    slug: 'brahmi-focus-enhancer',
    category: 'Herbal Supplements',
    shortDescription: 'Boosts memory and cognitive function.',
    fullDescription: 'Brahmi (Bacopa Monnieri) is a legendary herb used in Ayurveda to enhance memory, learning, and concentration. Perfect for students and professionals seeking mental clarity.',
    price: 499,
    compareAtPrice: 650,
    stock: 35,
    images: [
      unsplash('1596541655497-6a5682855113'), // Green herbs in mortar (Brahmi style)
      unsplash('1620916297397-a4a5402a3c6c'), // Fresh green medicinal plant
      unsplash('1546868871-7041f2a55e12')  // Wellness/Spa context
    ],
    video: VIDEOS.nature,
    specs: [
      { key: 'Form', value: 'Tablets' },
      { key: 'Count', value: '60' },
      { key: 'Dosage', value: '300mg' },
      { key: 'Organic', value: 'Yes' },
      { key: 'Origin', value: 'Kerala' },
      { key: 'Benefit', value: 'Memory' }
    ],
    rating: 4.5,
    reviews: 89,
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p3',
    sku: 'HERB-003',
    name: 'Holy Basil (Tulsi) Drops',
    slug: 'holy-basil-tulsi-drops',
    category: 'Herbal Supplements',
    shortDescription: 'Immunity booster and respiratory support.',
    fullDescription: 'Concentrated liquid extract of Holy Basil. Just a few drops in water helps boost immunity and supports respiratory health.',
    price: 350,
    compareAtPrice: 450,
    stock: 100,
    images: [
      unsplash('1599557404172-137887532386'), // Amber Dropper Bottle
      unsplash('1512069772995-ec65ed456d32'), // Fresh Green Leaves
      unsplash('1620916566398-39f1143ab7be')  // Essential oil texture
    ],
    video: VIDEOS.water,
    specs: [
      { key: 'Form', value: 'Liquid Drops' },
      { key: 'Volume', value: '30ml' },
      { key: 'Ingredients', value: 'Tulsi Extract' },
      { key: 'Alcohol Free', value: 'Yes' },
      { key: 'Usage', value: 'Add to water/tea' },
      { key: 'Benefit', value: 'Immunity' }
    ],
    rating: 4.7,
    reviews: 200,
    isActive: true
  },
  {
    id: 'p4',
    sku: 'HERB-004',
    name: 'Triphala Digestion Aid',
    slug: 'triphala-digestion',
    category: 'Herbal Supplements',
    shortDescription: 'Gentle detox and digestive health.',
    fullDescription: 'A classic Ayurvedic blend of three fruits (Amalaki, Bibhitaki, Haritaki) to support digestion and gentle detoxification.',
    price: 299,
    stock: 45,
    images: [
      unsplash('1596040033229-a9821ebd058d'), // Spices/Powder bowls
      unsplash('1615486511484-92e19082413f'), // Herbal powder in bowl
      unsplash('1532339142463-fd0a8979791a')  // Dried spices/herbs
    ],
    video: VIDEOS.calm,
    specs: [
      { key: 'Form', value: 'Powder' },
      { key: 'Weight', value: '100g' },
      { key: 'Organic', value: 'Yes' },
      { key: 'Usage', value: 'Warm water at night' },
      { key: 'Benefit', value: 'Detox' },
      { key: 'Flavor', value: 'Earthy' }
    ],
    rating: 4.3,
    reviews: 56,
    isActive: true
  },

  // --- SOUND THERAPY ---
  {
    id: 'p5',
    sku: 'SND-001',
    name: 'Tibetan Singing Bowl',
    slug: 'tibetan-singing-bowl',
    category: 'Sound Therapy',
    shortDescription: 'Hand-hammered for deep meditation.',
    fullDescription: 'Authentic hand-hammered singing bowl from Nepal. Produces a rich, deep tone that resonates with the Heart Chakra, perfect for meditation and sound healing sessions.',
    price: 2499,
    compareAtPrice: 3500,
    stock: 15,
    images: [
      unsplash('1602192509153-03e6d45dd689'), // Actual Tibetan Singing Bowl
      unsplash('1564593677490-6435d070b135'), // Meditation scene with bowl
      unsplash('1514533240744-b8e928d27577')  // Singing bowls group
    ],
    video: VIDEOS.abstract,
    specs: [
      { key: 'Material', value: '7 Metal Alloy' },
      { key: 'Diameter', value: '5 inches' },
      { key: 'Note', value: 'F (Heart Chakra)' },
      { key: 'Origin', value: 'Nepal' },
      { key: 'Includes', value: 'Striker & Cushion' },
      { key: 'Weight', value: '600g' }
    ],
    rating: 4.9,
    reviews: 42,
    isBestseller: true,
    isActive: true
  },
  {
    id: 'p6',
    sku: 'SND-002',
    name: 'Crystal Sound Tuning',
    slug: 'crystal-tuning-fork',
    category: 'Sound Therapy',
    shortDescription: 'The love frequency for DNA repair.',
    fullDescription: 'High-grade aluminum alloy tuning fork set with crystal attachments, tuned to 528Hz. Known as the "Love Frequency" or "Miracle Tone".',
    price: 1200,
    stock: 20,
    images: [
      unsplash('1610368140449-d3753c9e625a'), // Healing Crystals (representing crystal component)
      unsplash('1515949641470-826c7d24294a'), // Abstract clean metal lines
      unsplash('1515516904062-8e12175eb822')  // Quartz crystals
    ],
    video: VIDEOS.water,
    specs: [
      { key: 'Frequency', value: '528 Hz' },
      { key: 'Material', value: 'Aluminum & Crystal' },
      { key: 'Length', value: '15 cm' },
      { key: 'Usage', value: 'Healing' },
      { key: 'Pouch', value: 'Velvet included' },
      { key: 'Vibration', value: 'Long sustaining' }
    ],
    rating: 4.6,
    reviews: 30,
    isNew: true,
    isActive: true
  },
  {
    id: 'p7',
    sku: 'SND-003',
    name: 'Noise Cancelling Headphones',
    slug: 'noise-cancelling-headphones',
    category: 'Sound Therapy',
    shortDescription: 'Immersive silence for therapy.',
    fullDescription: 'Premium over-ear headphones with active noise cancellation. Ideal for listening to binaural beats and guided meditations without distraction.',
    price: 4999,
    compareAtPrice: 6999,
    stock: 10,
    images: [
      unsplash('1505740420928-5e560c06d30e'), // Over-ear Headphones Product Shot
      unsplash('1546435770-a3e426bf472b'), // Lifestyle headphones
      unsplash('1484704849700-f032a568e944')  // Headphones on desk
    ],
    video: VIDEOS.abstract,
    specs: [
      { key: 'Type', value: 'Over-ear' },
      { key: 'Connectivity', value: 'Bluetooth 5.0' },
      { key: 'Battery', value: '30 Hours' },
      { key: 'Feature', value: 'ANC' },
      { key: 'Color', value: 'Matte Black' },
      { key: 'Warranty', value: '1 Year' }
    ],
    rating: 4.7,
    reviews: 15,
    isActive: true
  },
  {
    id: 'p8',
    sku: 'SND-004',
    name: 'Rainstick - Bamboo',
    slug: 'bamboo-rainstick',
    category: 'Sound Therapy',
    shortDescription: 'Soothing nature sounds.',
    fullDescription: 'Create the calming sound of falling rain. Made from sustainable bamboo with lava stones inside.',
    price: 899,
    stock: 25,
    images: [
      unsplash('1557088926-7f4112e4776b'), // Bamboo stems
      unsplash('1605648911028-8f78f16119c6'), // Bamboo texture
      unsplash('1596726848149-a2e6f481c402')  // Wood grain
    ],
    video: VIDEOS.nature,
    specs: [
      { key: 'Material', value: 'Bamboo' },
      { key: 'Length', value: '50 cm' },
      { key: 'Sound', value: 'Rain/Water' },
      { key: 'Origin', value: 'Indonesia' },
      { key: 'Finish', value: 'Natural' },
      { key: 'Durability', value: 'High' }
    ],
    rating: 4.4,
    reviews: 18,
    isActive: true
  },

  // --- MERCHANDISE ---
  {
    id: 'p9',
    sku: 'MERCH-001',
    name: 'Eco-Friendly Yoga Mat',
    slug: 'eco-yoga-mat',
    category: 'Wellness Merchandise',
    shortDescription: 'Non-slip natural rubber.',
    fullDescription: 'A premium yoga mat made from 100% natural tree rubber. Provides excellent grip and cushioning for your daily practice.',
    price: 1800,
    compareAtPrice: 2500,
    stock: 40,
    images: [
      unsplash('1601925260368-ae2f83cf8b7f'), // Yoga Mat Rolled
      unsplash('1593164842264-854604db0060'), // Mat on floor
      unsplash('1518611012118-696072aa579a')  // Gym/Yoga setting
    ],
    video: VIDEOS.calm,
    specs: [
      { key: 'Material', value: 'Natural Rubber' },
      { key: 'Thickness', value: '5mm' },
      { key: 'Color', value: 'Teal' },
      { key: 'Eco-friendly', value: 'Biodegradable' },
      { key: 'Grip', value: 'Non-slip' },
      { key: 'Strap', value: 'Included' }
    ],
    rating: 4.8,
    reviews: 67,
    isFeatured: true,
    isActive: true
  },
  {
    id: 'p10',
    sku: 'MERCH-002',
    name: 'Mindfulness Journal',
    slug: 'mindfulness-journal',
    category: 'Wellness Merchandise',
    shortDescription: 'Daily prompts for gratitude.',
    fullDescription: 'Hardcover journal with 365 days of prompts to help you cultivate gratitude and mindfulness.',
    price: 599,
    stock: 100,
    images: [
      unsplash('1544816155-12df9643f363'), // Journal book vertical
      unsplash('1481627834876-b7833e8f5570'), // Open notebook writing
      unsplash('1506784983877-45594efa4cbe')  // Writing in diary
    ],
    video: VIDEOS.abstract,
    specs: [
      { key: 'Pages', value: '200' },
      { key: 'Cover', value: 'Hardbound Linen' },
      { key: 'Paper', value: '100 GSM' },
      { key: 'Size', value: 'A5' },
      { key: 'Ribbon', value: 'Yes' },
      { key: 'Theme', value: 'Gratitude' }
    ],
    rating: 4.9,
    reviews: 150,
    isBestseller: true,
    isActive: true
  },
  {
    id: 'p11',
    sku: 'MERCH-003',
    name: 'Aromatherapy Diffuser',
    slug: 'aromatherapy-diffuser',
    category: 'Wellness Merchandise',
    shortDescription: 'Ultrasonic mist for oils.',
    fullDescription: 'Quiet ultrasonic diffuser with ambient LED light. Perfect for dispersing essential oils to create a calming atmosphere.',
    price: 1499,
    compareAtPrice: 1999,
    stock: 30,
    images: [
      unsplash('1602928321679-560bb453f190'), // Diffuser (Main)
      unsplash('1602165997931-5463f2530d1d'), // Diffuser steam
      unsplash('1608553257321-72f87a8cb404')  // Essential Oils bottles
    ],
    video: VIDEOS.water,
    specs: [
      { key: 'Capacity', value: '300ml' },
      { key: 'Timer', value: '1h/3h/6h' },
      { key: 'Light', value: '7 Colors' },
      { key: 'Power', value: 'USB' },
      { key: 'Noise', value: '<25dB' },
      { key: 'Auto-off', value: 'Yes' }
    ],
    rating: 4.5,
    reviews: 45,
    isActive: true
  },
  {
    id: 'p12',
    sku: 'MERCH-004',
    name: 'Lavender Eye Pillow',
    slug: 'lavender-eye-pillow',
    category: 'Wellness Merchandise',
    shortDescription: 'Weighted relaxation mask.',
    fullDescription: 'Silk eye pillow filled with organic flaxseeds and dried lavender. Provide gentle pressure to relieve eye strain and induce sleep.',
    price: 450,
    stock: 60,
    images: [
      unsplash('1520698462058-20d75c2e36c5'), // Sleep mask/Eye pillow
      unsplash('1512413914633-b5043f4041ea'), // Lavender flowers
      unsplash('1542840843-3349799cded6')  // Soft comfortable bedding
    ],
    video: VIDEOS.calm,
    specs: [
      { key: 'Fabric', value: 'Silk' },
      { key: 'Filling', value: 'Flax & Lavender' },
      { key: 'Weight', value: '200g' },
      { key: 'Washable', value: 'Removable Cover' },
      { key: 'Scent', value: 'Lavender' },
      { key: 'Use', value: 'Sleep/Yoga' }
    ],
    rating: 4.7,
    reviews: 92,
    isNew: true,
    isActive: true
  }
];