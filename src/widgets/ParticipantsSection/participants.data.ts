export interface Participant {
  slug: string;
  name: string;
  industry: string;
  district: string;
  coverImage?: string;
  mainPhoto?: string;
  previewPhoto?: string;
  galleryImages?: string[];
  description?: string;
  tags?: string[];
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  whatsappUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export const participants: Participant[] = [
  {
    slug: 'sady-batkena',
    name: 'Сады Баткена',
    industry: 'Сельское хозяйство',
    district: 'Баткенский район',
    coverImage: '/sady-batkena.png',
    phone: '+996 700 000 001',
    whatsappUrl: 'https://wa.me/996700000001',
    instagramUrl: 'https://instagram.com/sady_batkena',
    facebookUrl: 'https://facebook.com/sady.batkena',
  },
  {
    slug: 'kuraga-plyus',
    name: 'Курага Плюс',
    industry: 'Сельское хозяйство',
    district: 'Кадамжайский район',
    coverImage: '/kuraga-plyus.png',
    phone: '+996 700 000 002',
    whatsappUrl: 'https://wa.me/996700000002',
    instagramUrl: 'https://instagram.com/kuraga_plyus',
    facebookUrl: 'https://facebook.com/kuraga.plyus',
  },
  {
    slug: 'batken-market',
    name: 'Баткен Маркет',
    industry: 'Торговля и услуги',
    district: 'Баткенский район',
    coverImage: '/batken-market.png',
    phone: '+996 700 000 003',
    whatsappUrl: 'https://wa.me/996700000003',
    instagramUrl: 'https://instagram.com/batken_market',
    facebookUrl: 'https://facebook.com/batken.market',
  },
  {
    slug: 'leylek-konsalt',
    name: 'Лейлек Консалт',
    industry: 'Торговля и услуги',
    district: 'Лейлекский район',
    coverImage: '/leylek-konsalt.png',
    phone: '+996 700 000 004',
    whatsappUrl: 'https://wa.me/996700000004',
    instagramUrl: 'https://instagram.com/leylek_konsalt',
    facebookUrl: 'https://facebook.com/leylek.konsalt',
  },
  {
    slug: 'leylek-agro',
    name: 'Лейлек Агро',
    industry: 'Сельское хозяйство',
    district: 'Лейлекский район',
    coverImage: '/leylek-agro.png',
    phone: '+996 700 000 005',
    whatsappUrl: 'https://wa.me/996700000005',
    instagramUrl: 'https://instagram.com/leylek_agro',
    facebookUrl: 'https://facebook.com/leylek.agro',
  },
  {
    slug: 'kadamzhay-frut',
    name: 'Кадамжай Фрут',
    industry: 'Сельское хозяйство',
    district: 'Кадамжайский район',
    coverImage: '/kadamzhay-frut.png',
    phone: '+996 700 000 006',
    whatsappUrl: 'https://wa.me/996700000006',
    instagramUrl: 'https://instagram.com/kadamzhay_frut',
    facebookUrl: 'https://facebook.com/kadamzhay.frut',
  },
  {
    slug: 'kerben-snab',
    name: 'Кербен Снаб',
    industry: 'Торговля и услуги',
    district: 'Лейлекский район',
    coverImage: '/kerben-snab.png',
    phone: '+996 700 000 007',
    whatsappUrl: 'https://wa.me/996700000007',
    instagramUrl: 'https://instagram.com/kerben_snab',
    facebookUrl: 'https://facebook.com/kerben.snab',
  },
  {
    slug: 'tropy-batkena',
    name: 'Тропы Баткена',
    industry: 'Туризм и общепит',
    district: 'Баткенский район',
    coverImage: '/tropy-batkena.png',
    phone: '+996 700 000 008',
    whatsappUrl: 'https://wa.me/996700000008',
    instagramUrl: 'https://instagram.com/tropy_batkena',
    facebookUrl: 'https://facebook.com/tropy.batkena',
  },
  {
    slug: 'urojay-kadamzhay',
    name: 'Урожай Кадамжая',
    industry: 'Сельское хозяйство',
    district: 'Кадамжайский район',
    coverImage: '/urojay-kadamzhay.png',
    phone: '+996 700 000 009',
    whatsappUrl: 'https://wa.me/996700000009',
    instagramUrl: 'https://instagram.com/urojay_kadamzhay',
    facebookUrl: 'https://facebook.com/urojay.kadamzhay',
  },
  {
    slug: 'zolotoy-abrikos',
    name: 'Золотой абрикос',
    industry: 'Сельское хозяйство',
    district: 'Баткенский район',
    coverImage: '/banner-zolotoy.png',
    mainPhoto: '/zolotoy-abrikos.png',
    previewPhoto: '/zolotoyAbrikos-sborka.png',
    galleryImages: [
      '/zolotoyAbrikos-sborka.png',
      '/kadamzhay-frut.png',
      '/urojay-kadamzhay.png',
      '/yujnaya-yarmarka.png',
    ],
    description:
      'Семейное предприятие из Баткенского района. Сушим и сортируем урюк и курагу из собственных садов и от фермеров района — около 40 хозяйств. Продаём оптом по Кыргызстану и в Казахстан, фасуем под заказ магазинов. Летом принимаем абрикос у фермеров по договору.',
    tags: ['Курага', 'Урюк', 'Абрикосовая косточка', 'Фасовка под заказ', 'Опт'],
    phone: '+996 772 410 225',
    email: 'info@zolotoy-abrikos.kg',
    website: 'zolotoy-abrikos.kg',
    address: 'Баткенский район, с. Самаркандек, ул. Садовая, 14',
    whatsappUrl: 'https://wa.me/996772410225',
    instagramUrl: 'https://instagram.com/zolotoy_abrikos_kg',
    facebookUrl: 'https://facebook.com/zolotoy.abrikos.kg',
  },
  {
    slug: 'yujnaya-yarmarka',
    name: 'Южная ярмарка',
    industry: 'Торговля и услуги',
    district: 'Кадамжайский район',
    coverImage: '/yujnaya-yarmarka.png',
    phone: '+996 700 000 011',
    whatsappUrl: 'https://wa.me/996700000011',
    instagramUrl: 'https://instagram.com/yujnaya_yarmarka',
    facebookUrl: 'https://facebook.com/yujnaya.yarmarka',
  },
  {
    slug: 'opora-biznesa',
    name: 'Опора Бизнеса',
    industry: 'Торговля и услуги',
    district: 'Баткенский район',
    coverImage: '/opora-biznesa.png',
    phone: '+996 700 000 010',
    whatsappUrl: 'https://wa.me/996700000010',
    instagramUrl: 'https://instagram.com/opora_biznesa',
    facebookUrl: 'https://facebook.com/opora.biznesa',
  },
];
