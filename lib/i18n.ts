export const locales = ['en', 'zh'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      collections: 'Collections',
      about: 'About',
      contact: 'Contact',
      cart: 'Cart',
      admin: 'Admin',
    },
    // Hero
    hero: {
      title: 'Timeless Elegance',
      subtitle: 'Crafted for those who appreciate the art of precision',
      cta: 'Explore Collection',
      learnMore: 'Learn Our Story',
    },
    // Collections
    collections: {
      title: 'Featured Collections',
      subtitle: 'Discover our curated selection of exceptional timepieces',
      viewAll: 'View All',
      classic: 'Classic Series',
      sport: 'Sport Series',
      luxury: 'Luxury Series',
    },
    // Brand Story
    story: {
      title: 'Our Heritage',
      subtitle: 'A Legacy of Excellence',
      description: 'For over a century, we have dedicated ourselves to the art of watchmaking. Each timepiece represents our unwavering commitment to precision, craftsmanship, and timeless design.',
      cta: 'Discover More',
    },
    // Testimonials
    testimonials: {
      title: 'What Our Clients Say',
      subtitle: 'Trusted by discerning collectors worldwide',
    },
    // Newsletter
    newsletter: {
      title: 'Stay Connected',
      subtitle: 'Subscribe to receive exclusive updates and offers',
      placeholder: 'Enter your email',
      cta: 'Subscribe',
    },
    // Products
    products: {
      title: 'Our Timepieces',
      filter: 'Filter',
      sort: 'Sort',
      price: 'Price',
      style: 'Style',
      material: 'Material',
      addToCart: 'Add to Cart',
      reviews: 'Reviews',
      description: 'Description',
      specifications: 'Specifications',
    },
    // Cart
    cart: {
      title: 'Shopping Cart',
      empty: 'Your cart is empty',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      continue: 'Continue Shopping',
      remove: 'Remove',
    },
    // Checkout
    checkout: {
      title: 'Checkout',
      shipping: 'Shipping Information',
      payment: 'Payment Details',
      review: 'Review Order',
      placeOrder: 'Place Order',
    },
    // About
    about: {
      title: 'About Us',
      heritage: 'Our Heritage',
      craftsmanship: 'Craftsmanship',
      innovation: 'Innovation',
    },
    // Contact
    contact: {
      title: 'Contact Us',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      address: 'Address',
      phone: 'Phone',
    },
    // Footer
    footer: {
      rights: 'All rights reserved',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
    // Admin
    admin: {
      dashboard: 'Dashboard',
      products: 'Products',
      orders: 'Orders',
      users: 'Users',
      analytics: 'Analytics',
      addProduct: 'Add Product',
      editProduct: 'Edit Product',
      deleteProduct: 'Delete Product',
      totalSales: 'Total Sales',
      totalOrders: 'Total Orders',
      totalUsers: 'Total Users',
      revenue: 'Revenue',
    },
  },
  zh: {
    // Navigation
    nav: {
      home: '首页',
      collections: '系列',
      about: '关于我们',
      contact: '联系我们',
      cart: '购物车',
      admin: '管理',
    },
    // Hero
    hero: {
      title: '永恒优雅',
      subtitle: '为欣赏精准艺术的人士精心打造',
      cta: '探索系列',
      learnMore: '了解我们的故事',
    },
    // Collections
    collections: {
      title: '精选系列',
      subtitle: '发现我们精心挑选的卓越时计',
      viewAll: '查看全部',
      classic: '经典系列',
      sport: '运动系列',
      luxury: '奢华系列',
    },
    // Brand Story
    story: {
      title: '我们的传承',
      subtitle: '卓越的传统',
      description: '百年以来，我们致力于制表艺术。每一枚时计都代表着我们对精准、工艺和永恒设计的坚定承诺。',
      cta: '了解更多',
    },
    // Testimonials
    testimonials: {
      title: '客户评价',
      subtitle: '深受全球鉴赏家信赖',
    },
    // Newsletter
    newsletter: {
      title: '保持联系',
      subtitle: '订阅以获取独家更新和优惠',
      placeholder: '输入您的邮箱',
      cta: '订阅',
    },
    // Products
    products: {
      title: '我们的时计',
      filter: '筛选',
      sort: '排序',
      price: '价格',
      style: '风格',
      material: '材质',
      addToCart: '加入购物车',
      reviews: '评价',
      description: '描述',
      specifications: '规格',
    },
    // Cart
    cart: {
      title: '购物车',
      empty: '您的购物车是空的',
      subtotal: '小计',
      shipping: '运费',
      total: '总计',
      checkout: '去结算',
      continue: '继续购物',
      remove: '移除',
    },
    // Checkout
    checkout: {
      title: '结算',
      shipping: '收货信息',
      payment: '支付详情',
      review: '订单确认',
      placeOrder: '提交订单',
    },
    // About
    about: {
      title: '关于我们',
      heritage: '我们的传承',
      craftsmanship: '精湛工艺',
      innovation: '创新精神',
    },
    // Contact
    contact: {
      title: '联系我们',
      name: '姓名',
      email: '邮箱',
      message: '留言',
      send: '发送消息',
      address: '地址',
      phone: '电话',
    },
    // Footer
    footer: {
      rights: '版权所有',
      privacy: '隐私政策',
      terms: '服务条款',
    },
    // Admin
    admin: {
      dashboard: '仪表盘',
      products: '产品管理',
      orders: '订单管理',
      users: '用户管理',
      analytics: '数据分析',
      addProduct: '添加产品',
      editProduct: '编辑产品',
      deleteProduct: '删除产品',
      totalSales: '总销售额',
      totalOrders: '总订单数',
      totalUsers: '总用户数',
      revenue: '收入',
    },
  },
} as const

export type TranslationKey = keyof typeof translations.en
