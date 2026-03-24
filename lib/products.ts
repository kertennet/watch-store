export interface Product {
  id: string
  name: string
  nameZh: string
  price: number
  image: string
  category: 'classic' | 'sport' | 'luxury'
  material: 'steel' | 'gold' | 'titanium' | 'platinum'
  description: string
  descriptionZh: string
  specs: {
    movement: string
    case: string
    waterResistance: string
    crystal: string
  }
  rating: number
  reviews: number
  featured?: boolean
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Chronos Royal',
    nameZh: '皇家时光',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    category: 'luxury',
    material: 'gold',
    description: 'An exquisite timepiece featuring 18k gold case with intricate guilloche dial. The Chronos Royal embodies the pinnacle of luxury watchmaking.',
    descriptionZh: '一款精美的时计，采用18K金表壳和精致的玑镂表盘。皇家时光代表了奢华制表的巅峰。',
    specs: {
      movement: 'Automatic',
      case: '42mm 18k Gold',
      waterResistance: '100m',
      crystal: 'Sapphire',
    },
    rating: 4.9,
    reviews: 128,
    featured: true,
  },
  {
    id: '2',
    name: 'Navigator Pro',
    nameZh: '领航者专业版',
    price: 8900,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
    category: 'sport',
    material: 'titanium',
    description: 'Built for adventure, the Navigator Pro features a titanium case with ceramic bezel. Perfect for explorers and professionals alike.',
    descriptionZh: '为冒险而生，领航者专业版采用钛金属表壳和陶瓷表圈。完美适合探险家和专业人士。',
    specs: {
      movement: 'Automatic',
      case: '44mm Titanium',
      waterResistance: '300m',
      crystal: 'Sapphire',
    },
    rating: 4.8,
    reviews: 256,
    featured: true,
  },
  {
    id: '3',
    name: 'Heritage Classic',
    nameZh: '传承经典',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80',
    category: 'classic',
    material: 'steel',
    description: 'Timeless elegance meets modern precision. The Heritage Classic features a minimalist design with exceptional craftsmanship.',
    descriptionZh: '永恒优雅与现代精准的完美结合。传承经典采用极简设计，工艺精湛。',
    specs: {
      movement: 'Automatic',
      case: '40mm Stainless Steel',
      waterResistance: '50m',
      crystal: 'Sapphire',
    },
    rating: 4.7,
    reviews: 342,
    featured: true,
  },
  {
    id: '4',
    name: 'Midnight Moon',
    nameZh: '午夜之月',
    price: 15800,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
    category: 'luxury',
    material: 'platinum',
    description: 'The Midnight Moon showcases a stunning moonphase complication in a platinum case. A masterpiece of haute horlogerie.',
    descriptionZh: '午夜之月在铂金表壳中展示令人惊叹的月相复杂功能。高级制表的杰作。',
    specs: {
      movement: 'Automatic with Moonphase',
      case: '41mm Platinum',
      waterResistance: '50m',
      crystal: 'Sapphire',
    },
    rating: 5.0,
    reviews: 89,
  },
  {
    id: '5',
    name: 'Aqua Diver',
    nameZh: '深海潜水者',
    price: 7200,
    image: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80',
    category: 'sport',
    material: 'steel',
    description: 'Professional diving watch with 500m water resistance. The Aqua Diver is built to withstand the most demanding underwater conditions.',
    descriptionZh: '专业潜水表，防水深度500米。深海潜水者专为最苛刻的水下环境打造。',
    specs: {
      movement: 'Automatic',
      case: '45mm Stainless Steel',
      waterResistance: '500m',
      crystal: 'Sapphire',
    },
    rating: 4.8,
    reviews: 198,
  },
  {
    id: '6',
    name: 'Dress Elite',
    nameZh: '典雅精英',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80',
    category: 'classic',
    material: 'steel',
    description: 'The perfect companion for formal occasions. Ultra-thin profile with sophisticated design.',
    descriptionZh: '正式场合的完美伴侣。超薄外观，设计精致。',
    specs: {
      movement: 'Manual',
      case: '38mm Stainless Steel',
      waterResistance: '30m',
      crystal: 'Sapphire',
    },
    rating: 4.6,
    reviews: 156,
  },
  {
    id: '7',
    name: 'Chrono Sport',
    nameZh: '运动计时',
    price: 9500,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80',
    category: 'sport',
    material: 'titanium',
    description: 'High-performance chronograph with precision timing. Designed for athletes and motorsport enthusiasts.',
    descriptionZh: '高性能计时码表，精准计时。专为运动员和赛车爱好者设计。',
    specs: {
      movement: 'Automatic Chronograph',
      case: '43mm Titanium',
      waterResistance: '200m',
      crystal: 'Sapphire',
    },
    rating: 4.9,
    reviews: 221,
  },
  {
    id: '8',
    name: 'Imperial Gold',
    nameZh: '帝王之金',
    price: 24500,
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80',
    category: 'luxury',
    material: 'gold',
    description: 'Our flagship model featuring tourbillon movement in solid 18k gold. Limited edition of 100 pieces worldwide.',
    descriptionZh: '我们的旗舰型号，采用纯18K金陀飞轮机芯。全球限量100枚。',
    specs: {
      movement: 'Manual Tourbillon',
      case: '42mm 18k Gold',
      waterResistance: '30m',
      crystal: 'Sapphire',
    },
    rating: 5.0,
    reviews: 42,
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'James Chen',
    nameZh: '陈先生',
    role: 'Business Executive',
    roleZh: '企业高管',
    content: 'The attention to detail is remarkable. My Chronos Royal has become an essential part of who I am.',
    contentZh: '对细节的关注令人惊叹。我的皇家时光已成为我不可或缺的一部分。',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    nameZh: '米切尔女士',
    role: 'Art Collector',
    roleZh: '艺术收藏家',
    content: 'A true masterpiece of craftsmanship. The Midnight Moon is simply breathtaking.',
    contentZh: '真正的工艺杰作。午夜之月简直令人叹为观止。',
    rating: 5,
  },
  {
    id: '3',
    name: 'Michael Roberts',
    nameZh: '罗伯茨先生',
    role: 'Professional Diver',
    roleZh: '专业潜水员',
    content: 'The Aqua Diver performs flawlessly at extreme depths. Reliable and beautiful.',
    contentZh: '深海潜水者在极端深度下表现完美。可靠又美观。',
    rating: 5,
  },
]
