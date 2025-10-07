import saltLampImg from '@/assets/salt-lamp.jpg';
import saltGrinderImg from '@/assets/salt-grinder.jpg';
import bathSaltImg from '@/assets/bath-salt.jpg';
import saltTileImg from '@/assets/salt-tile.jpg';
import saltJewelryImg from '@/assets/salt-jewelry.jpg';
import saltLampBowl from '@/assets/salt-lamp-bowl.png';
import heartSaltLamp from '@/assets/heart-salt-lamp.png';
import plugNightLight from '@/assets/plug-night-light.png';
import heartCandleHolders from '@/assets/heart-candle-holders.png';
import saltTilesPack from '@/assets/salt-tiles-pack.png';
import saltStones from '@/assets/salt-stones.png';
import Saltgrinderoriginal from '../assets/saltgrinder-original.jpg';
import saltgrind from '../assets/image.png';
export interface Product {
  id: string;
  name: string;
  category: 'lamps' | 'bath-body' | 'cooking' | 'jewelry' | 'decor';
  price: number;
  image: string;
  description: string;
  benefits: string[];
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'salt-lamp-bowl-massage',
    name: 'Himalayan Salt Lamp Bowl with 6 Massage Balls',
    category: 'lamps',
    price: 49.99,
    image: saltLampBowl,
    description: 'Dimmable Natural Pink Rock Salt Lamp for Relaxation, Meditation, Yoga, Spa, Office, Bedroom, Wellness, Home Decor, and Unique Gift. Includes 6 massage balls for added therapeutic benefits.',
    benefits: [
      'Dimmable for perfect ambiance',
      'Includes 6 massage balls',
      'Perfect for meditation and yoga',
      'Natural air purification',
      'Creates peaceful spa atmosphere',
      'Unique wellness gift'
    ],
    featured: true
  },
  {
    id: 'heart-shaped-lamp',
    name: 'Heart Shaped Himalayan Salt Lamp Night Light',
    category: 'lamps',
    price: 34.99,
    image: heartSaltLamp,
    description: 'Natural Hand Carved Salt Crystal Wall Light with Extra Bulbs. Releases Negative Ions Perfect for Bedroom, Living Room, Office, Home Decor, Yoga (1 Pack, Heart).',
    benefits: [
      'Beautiful heart shape design',
      'Hand-carved natural salt crystal',
      'Includes extra bulbs',
      'Releases negative ions',
      'Perfect romantic ambiance',
      'Wall mountable design'
    ],
    featured: true
  },
  {
    id: 'plug-in-night-light',
    name: 'Himalayan Salt Night Light',
    category: 'lamps',
    price: 24.99,
    image: plugNightLight,
    description: 'Plug in Hand Carved Crystal Night Light – Best Living Room, Bathroom, Hallway Light (5 inches, 2 lbs.) Unique Gift Ideas. Compact and convenient.',
    benefits: [
      'Plug-in convenience',
      'Hand carved crystal',
      'Perfect for any room',
      'Compact 5-inch design',
      'No cords or setup needed',
      'Makes unique gift'
    ],
    featured: true
  },
  {
    id: 'heart-candle-holders',
    name: 'Pure Himalayan Salt Candle Holders',
    category: 'decor',
    price: 39.99,
    image: heartCandleHolders,
    description: 'Heart Shaped Himalayan Salt Tea Candle Holder | Hand Crafted Himalayan Tealight Holders | Salt Candle Holder for Decor | Salt Lamp Tealight Holders. Set includes multiple holders.',
    benefits: [
      'Beautiful heart-shaped design',
      'Hand crafted from pure salt',
      'Perfect for meditation',
      'Creates romantic ambiance',
      'Multi-piece set included',
      'Unique home decor'
    ],
    featured: true
  },
  {
    id: 'salt-tiles-6-pack',
    name: 'Himalayan Salt Tiles 8x4x1 Pack of 6',
    category: 'decor',
    price: 129.99,
    image: saltTilesPack,
    description: 'Himalayan Salt Bricks for Spa, Sauna, Dry Age, & Home Decor. 2.6 lbs Each Tile. Perfect for building salt walls and creating therapeutic environments.',
    benefits: [
      'Professional grade 8x4x1 tiles',
      'Pack of 6 tiles included',
      'Perfect for spa and sauna',
      'Ideal for dry aging',
      'Build stunning salt walls',
      '2.6 lbs per tile'
    ],
    featured: true
  },
  {
    id: 'himalayan-salt-stones',
    name: 'Himalayan Pink Crystal Salt Stones',
    category: 'decor',
    price: 19.99,
    image: saltStones,
    description: '1.18 to 1.97 Inches, 0.22 Pounds for Salt Lamp, Bowl, and Decorations M33, Orange. Natural crystal stones perfect for decoration and wellness applications.',
    benefits: [
      'Natural crystal stones',
      'Perfect for salt lamps',
      'Decorative bowl filler',
      'Beautiful orange pink color',
      'Versatile uses',
      'Natural and authentic'
    ],
    featured: true
  },
  // {
  //   id: 'candle-holder',
  //   name: 'Himalayan Salt Candle Holder',
  //   category: 'decor',
  //   price: 19.99,
  //   image: saltLampImg,
  //   description: 'Hand-carved salt crystal candle holder. Creates a beautiful glow when lit with your favorite candle.',
  //   benefits: [
  //     'Hand-carved from natural salt',
  //     'Fits standard tealight candles',
  //     'Unique natural patterns',
  //     'Creates peaceful ambiance',
  //     'Perfect for meditation'
  //   ]
  // },
  // {
  //   id: 'pink-salt-grinder',
  //   name: 'Organic Himalayan Pink Salt Grinder',
  //   category: 'cooking',
  //   price: 12.99,
  //   image: saltGrinderImg,
  //   description: 'Herbion Naturals Himalayan Pink Salt Grinder with coarse grain. 100% pure with 84 minerals, triple washed in spring water. Refillable, organic, vegan, kosher certified, perfect for paleo and keto diets.',
  //   benefits: [
  //     'Contains 84 essential minerals',
  //     'Triple washed in spring water',
  //     'Vegan and kosher certified',
  //     'Refillable grinder',
  //     'Keto and paleo friendly',
  //     '100% organic and natural'
  //   ]
  // },
  {
    id: 'candle-holder',
    name: 'Himalayan Salt Candle Holder',
    category: 'decor',
    price: 19.99,
    image: saltLampImg,
    description: 'Hand-carved salt crystal candle holder. Creates a beautiful glow when lit with your favorite candle.',
    benefits: [
      'Hand-carved from natural salt',
      'Fits standard tealight candles',
      'Unique natural patterns',
      'Creates peaceful ambiance',
      'Perfect for meditation'
    ]
  },
  {
    id: 'salt-tiles',
    name: 'Himalayan Salt Tiles (Set of 6)',
    category: 'decor',
    price: 89.99,
    image: saltTileImg,
    description: 'Premium salt tiles for wall installation. Creates a stunning backlit feature wall with natural health benefits.',
    benefits: [
      'Easy wall installation',
      'Backlit design option',
      'Natural air ionization',
      '100% pure Himalayan salt',
      'Unique interior design element'
    ]
  },
  {
    id: 'pink-salt-grinder',
    name: 'Organic Himalayan Pink Salt Grinder',
    category: 'cooking',
    price: 12.99,
    image: saltgrind,
    description: 'Herbion Naturals Himalayan Pink Salt Grinder with coarse grain. 100% pure with 84 minerals, triple washed in spring water. Refillable, organic, vegan, kosher certified, perfect for paleo and keto diets.',
    benefits: [
      'Contains 84 essential minerals',
      'Triple washed in spring water',
      'Vegan and kosher certified',
      'Refillable grinder',
      'Keto and paleo friendly',
      '100% organic and natural'
    ]
  },
  {
    id: 'bath-salt-luxury',
    name: 'Luxury Himalayan Bath Salt',
    category: 'bath-body',
    price: 24.99,
    image: bathSaltImg,
    description: 'Premium bath salts made from pure Himalayan pink salt. Detoxifies, relaxes muscles, and rejuvenates skin.',
    benefits: [
      'Detoxifies the body',
      'Relaxes sore muscles',
      'Improves skin hydration',
      'Reduces inflammation',
      'Promotes better sleep',
      '100% natural minerals'
    ]
  },
  {
    id: 'salt-jewelry-pendant',
    name: 'Himalayan Salt Crystal Pendant',
    category: 'jewelry',
    price: 39.99,
    image: saltJewelryImg,
    description: 'Handcrafted pendant featuring natural Himalayan salt crystal. Unique piece of wearable wellness jewelry.',
    benefits: [
      'Unique natural patterns',
      'Potential wellness benefits',
      'Handcrafted with care',
      'Adjustable chain',
      'Makes a perfect gift'
    ]
  }
];
export const categories = [
  { id: 'all', name: 'All Products', path: '/products/all' },
  { id: 'lamps', name: 'Lamps', path: '/lamps' },
  { id: 'bath-body', name: 'Bath & Body', path: '/bath-body' },
  { id: 'cooking', name: 'Cooking', path: '/cooking' },
  { id: 'jewelry', name: 'Jewelry', path: '/jewelry' },
  { id: 'decor', name: 'Decor', path: '/decor' }
];
