export interface MenuItem {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  priceFormatted: string;
  ingredients?: string;
  category:
    | 'gourmet-tradicionais'
    | 'gourmet-assinaturas'
    | 'gourmet-especiais'
    | 'hot-dog'
    | 'industrializados'
    | 'frango'
    | 'calabresa'
    | 'porcoes'
    | 'adicionais'
    | 'bebidas';
  photo?: string;
  photoAlt?: string;
}

export interface DeliveryZone {
  area: string;
  note?: string;
  fee: number;
  feeFormatted: string;
}

export interface BrandAsset {
  id: string;
  src: string;
  type: 'photo-produto' | 'photo-ambiente' | 'cardapio-oficial' | 'arte-entrega';
  title: string;
  description: string;
  aspect: 'portrait' | 'square' | 'tall';
  isDuplicate?: boolean;
}

// Preencher com a URL oficial do perfil quando disponibilizada pelo cliente
export const INSTAGRAM_URL = '';

export const BRAND_INFO = {
  name: "JOTA'S Burger",
  menuWordmark: "JOTA'S BURGUER",
  subtitle: 'Gourmet Experience',
  slogan: 'Sabor que marca. Experiência que fica.',
  instagram: '@jotasburg',
  phoneDisplay: '(11) 99397-8349',
  whatsappNumber: '5511993978349',
  officialLogo: '/assets/jotas-logo-official.png',
  heroPhoto: '/assets/aistudio/unnamed_d9cc178a.webp',
  heroVideo: '/assets/aistudio/Hamburger_commercial_video_creation_88f39049_48262b2e.mp4',
  heroVideoPoster: '/assets/hero-video-poster.jpg',
  address: {
    street: 'Rua José Triboni, 44',
    reference: 'Praça Expedicionários',
    neighborhood: 'Sabaúna',
    city: 'Mogi das Cruzes',
    state: 'SP',
    zip: '08850-100',
    full: 'Rua José Triboni, 44 — Praça Expedicionários, Sabaúna, Mogi das Cruzes – SP, CEP 08850-100',
  },
  googleRating: {
    score: '5,0',
    reviewCount: 12,
    pendingConfirmation: true,
  },
  hours: {
    inStoreStatus: 'Horário de funcionamento presencial pendente de confirmação',
    deliveryDays: 'Sexta, Sábado e Domingo',
    deliveryUntil: 'Até às 22h30',
  },
} as const;

export function buildWhatsAppLink(message?: string): string {
  const defaultMsg =
    "Olá! Conheci a JOTA'S Burger pelo site e gostaria de fazer um pedido.";
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    message ?? defaultMsg
  )}`;
}

export function buildProductWhatsAppLink(productLabel: string): string {
  return buildWhatsAppLink(
    `Olá! Conheci a JOTA'S Burger pelo site e gostaria de pedir: ${productLabel}.`
  );
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    area: 'Sabaúna',
    note: 'Taxa fixa',
    fee: 5,
    feeFormatted: 'R$ 5,00',
  },
  {
    area: 'César de Souza e Botujuru',
    fee: 15,
    feeFormatted: 'R$ 15,00',
  },
  {
    area: 'Guararema',
    note: 'Centro e Luiz Carlos',
    fee: 20,
    feeFormatted: 'R$ 20,00',
  },
];

export const CLIENT_ASSETS: BrandAsset[] = [
  {
    id: 'photo-new-york',
    src: '/assets/aistudio/unnamed_d9cc178a.webp',
    type: 'photo-produto',
    title: 'Burger Artesanal no Cestinho (Cheddar, Picles e Cebola Roxa)',
    description:
      'Pão brioche dourado, cheddar derretido, picles, cebola roxa e alface no papel personalizado da casa.',
    aspect: 'portrait',
  },
  {
    id: 'photo-bacon-wrap',
    src: '/assets/aistudio/unnamed__4__1431837b.webp',
    type: 'photo-produto',
    title: 'Burger Suculento com Bacon e Queijo Derretido',
    description:
      'Hambúrguer servido no envelope térmico com queijo cremoso, fatias de bacon dourado, cebola roxa e alface.',
    aspect: 'portrait',
  },
  {
    id: 'photo-batata-bacon',
    src: '/assets/aistudio/unnamed__3__bffbbb97.webp',
    type: 'photo-produto',
    title: 'Porção de Batata (400g) com Bacon Crocante',
    description:
      'Batata frita servida no cestinho com generoso molho especial e bacon crocante.',
    aspect: 'square',
  },
  {
    id: 'photo-mesa-salao',
    src: '/assets/aistudio/unnamed__5__9cbf4747.webp',
    type: 'photo-ambiente',
    title: 'Experiência na Mesa — Burgers, Onion Rings e Ambiente',
    description:
      'Dois hambúrgueres artesanais, porção de anéis de cebola (10un), maionese da casa, bebidas e o salão (@jotasburg).',
    aspect: 'tall',
  },
  {
    id: 'photo-batata-smiles',
    src: '/assets/aistudio/unnamed__2__6225f932.webp',
    type: 'photo-ambiente',
    title: 'Porção com Cheddar e Mesas do Salão',
    description:
      'Porção em cestinho acompanhada de cheddar cremoso, com vista para as mesas e banquetas do ambiente.',
    aspect: 'portrait',
  },
  {
    id: 'photo-batata-smiles-dup',
    src: '/assets/aistudio/unnamed__1__6225f932.webp',
    type: 'photo-ambiente',
    title: 'Porção com Cheddar (Cópia enviada)',
    description: 'Arquivo duplicado de unnamed__2__6225f932.webp.',
    aspect: 'portrait',
    isDuplicate: true,
  },
  {
    id: 'flyer-entrega',
    src: '/assets/aistudio/unnamed_641e8e92.jpg',
    type: 'arte-entrega',
    title: 'Arte Oficial de Entrega',
    description:
      'Taxas de entrega para Sabaúna, César de Souza/Botujuru e Guararema; entregas sextas, sábados e domingos até 22h30.',
    aspect: 'portrait',
  },
  {
    id: 'menu-gourmet',
    src: '/assets/aistudio/unnamed_a5479810.png',
    type: 'cardapio-oficial',
    title: 'Cardápio Oficial Gourmet — 180g',
    description: 'Tradicionais, Assinaturas da Casa e Especiais.',
    aspect: 'tall',
  },
  {
    id: 'menu-tradicional',
    src: '/assets/aistudio/unnamed__1__e82582b4.png',
    type: 'cardapio-oficial',
    title: 'Cardápio Oficial — Hot-Dog, Industrializados, Frango e Calabresa',
    description: 'Lanches tradicionais identificados por estados e capitais.',
    aspect: 'tall',
  },
  {
    id: 'menu-acompanhamentos',
    src: '/assets/aistudio/unnamed__2__ce897ff2.png',
    type: 'cardapio-oficial',
    title: 'Cardápio Oficial — Porções, Adicionais e Bebidas',
    description: 'Porções, extras para personalização e carta de bebidas.',
    aspect: 'tall',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // GOURMET 180g - TRADICIONAIS
  {
    id: 'x-burguer-gourmet',
    name: 'X-Burguer',
    price: 19.9,
    priceFormatted: 'R$ 19,90',
    ingredients: 'Hambúrguer, mussarela e maionese da casa.',
    category: 'gourmet-tradicionais',
  },
  {
    id: 'x-salada-gourmet',
    name: 'X-Salada',
    price: 23.9,
    priceFormatted: 'R$ 23,90',
    ingredients: 'Hambúrguer, mussarela, alface americano, tomate e maionese da casa.',
    category: 'gourmet-tradicionais',
  },
  {
    id: 'x-bacon-salada-gourmet',
    name: 'X-Bacon Salada',
    price: 28.9,
    priceFormatted: 'R$ 28,90',
    ingredients: 'Hambúrguer, mussarela, alface americano, tomate, bacon e maionese da casa.',
    category: 'gourmet-tradicionais',
  },

  // GOURMET 180g - ASSINATURAS DA CASA
  {
    id: 'miami',
    name: 'Miami',
    price: 32.9,
    priceFormatted: 'R$ 32,90',
    ingredients: 'Hambúrguer, cheddar, bacon crocante e molho especial.',
    category: 'gourmet-assinaturas',
  },
  {
    id: 'new-york',
    name: 'New York',
    price: 42.9,
    priceFormatted: 'R$ 42,90',
    ingredients: 'Hambúrguer, cheddar, picles, cebola roxa, alface e molho especial.',
    category: 'gourmet-assinaturas',
    photo: '/assets/aistudio/unnamed_d9cc178a.webp',
    photoAlt:
      "Hambúrguer New York da JOTA'S Burger com pão brioche, cheddar derretido, picles, cebola roxa e alface no cestinho",
  },
  {
    id: 'lisboa',
    name: 'Lisboa',
    price: 38.9,
    priceFormatted: 'R$ 38,90',
    ingredients: 'Hambúrguer, Catupiry, cebola crispy e maionese especial.',
    category: 'gourmet-assinaturas',
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    price: 37.9,
    priceFormatted: 'R$ 37,90',
    ingredients: 'Hambúrguer, mussarela, rúcula, tomate seco e molho especial.',
    category: 'gourmet-assinaturas',
  },

  // GOURMET 180g - ESPECIAIS
  {
    id: 'berlim',
    name: 'Berlim',
    price: 42.9,
    priceFormatted: 'R$ 42,90',
    ingredients: 'Hambúrguer, duplo cheddar, bacon e barbecue.',
    category: 'gourmet-especiais',
  },
  {
    id: 'texas',
    name: 'Texas',
    price: 39.9,
    priceFormatted: 'R$ 39,90',
    ingredients: 'Hambúrguer, cheddar, pimenta biquinho, alface americano e maionese da casa.',
    category: 'gourmet-especiais',
  },
  {
    id: 'madri',
    name: 'Madri',
    price: 47.9,
    priceFormatted: 'R$ 47,90',
    ingredients: 'Hambúrguer, cheddar, cebola crispy, rúcula e molho da casa.',
    category: 'gourmet-especiais',
  },
  {
    id: 'roma',
    name: 'Roma',
    price: 47.9,
    priceFormatted: 'R$ 47,90',
    ingredients: 'Hambúrguer, mussarela, tomate seco, manjericão e molho italiano.',
    category: 'gourmet-especiais',
  },
  {
    id: 'big-bang',
    name: 'Big Bang',
    price: 48.9,
    priceFormatted: 'R$ 48,90',
    ingredients: 'Dois hambúrgueres, cheddar, Catupiry e cebola crispy.',
    category: 'gourmet-especiais',
  },

  // HOT-DOG
  {
    id: 'hot-dog-rs',
    name: 'Rio Grande do Sul',
    subtitle: 'Simples',
    price: 12.0,
    priceFormatted: 'R$ 12,00',
    ingredients: 'Pão, maionese, salsicha, batata palha, alface e tomate.',
    category: 'hot-dog',
  },
  {
    id: 'hot-dog-sc',
    name: 'Santa Catarina',
    subtitle: 'Completo',
    price: 18.0,
    priceFormatted: 'R$ 18,00',
    ingredients: 'Pão, maionese, salsicha, bacon, mussarela, batata palha, alface e tomate.',
    category: 'hot-dog',
  },

  // INDUSTRIALIZADOS
  {
    id: 'ind-sp',
    name: 'São Paulo',
    subtitle: 'X-Burguer',
    price: 12.0,
    priceFormatted: 'R$ 12,00',
    ingredients: 'Pão, maionese, hambúrguer e mussarela.',
    category: 'industrializados',
  },
  {
    id: 'ind-mg',
    name: 'Minas Gerais',
    subtitle: 'X-Salada',
    price: 17.0,
    priceFormatted: 'R$ 17,00',
    ingredients: 'Pão, maionese, hambúrguer, mussarela, alface e tomate.',
    category: 'industrializados',
  },
  {
    id: 'ind-rj',
    name: 'Rio de Janeiro',
    subtitle: 'X-Egg Bacon',
    price: 23.0,
    priceFormatted: 'R$ 23,00',
    ingredients: 'Pão, maionese, hambúrguer, mussarela, bacon, ovo, alface e tomate.',
    category: 'industrializados',
  },

  // FRANGO
  {
    id: 'frango-go',
    name: 'Goiás',
    subtitle: 'X-Frango Salada',
    price: 18.0,
    priceFormatted: 'R$ 18,00',
    ingredients: 'Pão, maionese, filé de frango, mussarela, alface e tomate.',
    category: 'frango',
  },
  {
    id: 'frango-df',
    name: 'Brasília',
    subtitle: 'X-Frango Egg Bacon',
    price: 23.0,
    priceFormatted: 'R$ 23,00',
    ingredients: 'Pão, maionese, filé de frango, mussarela, ovo, bacon, alface e tomate.',
    category: 'frango',
  },

  // CALABRESA
  {
    id: 'calabresa-ba',
    name: 'Bahia',
    subtitle: 'X-Calabresa Salada',
    price: 18.0,
    priceFormatted: 'R$ 18,00',
    ingredients: 'Pão, maionese, calabresa, mussarela, alface e tomate.',
    category: 'calabresa',
  },
  {
    id: 'calabresa-fortaleza',
    name: 'Fortaleza',
    subtitle: 'X-Calabresa Egg Bacon',
    price: 23.0,
    priceFormatted: 'R$ 23,00',
    ingredients: 'Pão, maionese, calabresa, mussarela, alface e tomate.',
    category: 'calabresa',
  },

  // PORÇÕES
  {
    id: 'porcao-batata',
    name: 'Batata',
    subtitle: '400g',
    price: 24.9,
    priceFormatted: 'R$ 24,90',
    ingredients: 'Acompanha molho especial e bacon crocante.',
    category: 'porcoes',
    photo: '/assets/aistudio/unnamed__3__bffbbb97.webp',
    photoAlt: "Porção de Batata 400g com molho especial e bacon crocante da JOTA'S Burger",
  },
  {
    id: 'porcao-anel-cebola',
    name: 'Anel de Cebola',
    subtitle: '10 unidades',
    price: 23.9,
    priceFormatted: 'R$ 23,90',
    ingredients: 'Acompanha maionese da casa.',
    category: 'porcoes',
    photo: '/assets/anel-de-cebola-recorte.webp',
    photoAlt: "Porção de Anel de Cebola empanado servida no cestinho da JOTA'S Burger",
  },

  // ADICIONAIS (transcritos integralmente da lâmina oficial unnamed__2__ce897ff2.png)
  { id: 'add-maionese', name: 'Maionese da casa', price: 4.0, priceFormatted: 'R$ 4,00', category: 'adicionais' },
  { id: 'add-molho-especial', name: 'Molho especial da casa', price: 5.0, priceFormatted: 'R$ 5,00', category: 'adicionais' },
  { id: 'add-barbecue', name: 'Barbecue', price: 5.0, priceFormatted: 'R$ 5,00', category: 'adicionais' },
  { id: 'add-cheddar-catupiry', name: 'Cheddar ou Catupiry', price: 8.0, priceFormatted: 'R$ 8,00', category: 'adicionais' },
  { id: 'add-hamburguer-gourmet', name: 'Hambúrguer Gourmet', price: 12.0, priceFormatted: 'R$ 12,00', category: 'adicionais' },
  { id: 'add-frango', name: 'Frango', price: 9.0, priceFormatted: 'R$ 9,00', category: 'adicionais' },
  { id: 'add-calabresa', name: 'Calabresa', price: 9.0, priceFormatted: 'R$ 9,00', category: 'adicionais' },
  { id: 'add-hamburguer-ind', name: 'Hambúrguer Industrializado', price: 9.0, priceFormatted: 'R$ 9,00', category: 'adicionais' },
  { id: 'add-salsicha', name: 'Salsicha', price: 4.0, priceFormatted: 'R$ 4,00', category: 'adicionais' },
  { id: 'add-bacon', name: 'Bacon', price: 8.0, priceFormatted: 'R$ 8,00', category: 'adicionais' },

  // BEBIDAS (transcritas integralmente da lâmina oficial unnamed__2__ce897ff2.png)
  { id: 'beb-suco-polpa', name: 'Sucos Polpa', price: 12.0, priceFormatted: 'R$ 12,00', category: 'bebidas' },
  { id: 'beb-refri-lata', name: 'Refrigerante Lata', price: 7.5, priceFormatted: 'R$ 7,50', category: 'bebidas' },
  { id: 'beb-refri-600', name: 'Refrigerante 600 ml', price: 11.9, priceFormatted: 'R$ 11,90', category: 'bebidas' },
  {
    id: 'beb-refri-2l',
    name: 'Refrigerantes 2 Litros',
    price: 17.9,
    priceFormatted: 'R$ 17,90',
    ingredients: 'Coca, Fanta Laranja e Uva e Guaraná Antártica.',
    category: 'bebidas',
  },
  { id: 'beb-agua', name: 'Água', price: 3.9, priceFormatted: 'R$ 3,90', category: 'bebidas' },
  { id: 'beb-cerveja-lata', name: 'Cervejas Lata', price: 8.9, priceFormatted: 'R$ 8,90', category: 'bebidas' },
];
