import {
  BRAND_INFO,
  DELIVERY_ZONES,
  MENU_ITEMS,
  type DeliveryZone,
  type MenuItem,
} from '../data/jotasData';
import type { PaymentMethodConfig } from '../types/order';

export interface DeliveryZoneOption extends DeliveryZone {
  id: string;
  feeKnown: boolean;
}

export const OTHER_DELIVERY_ZONE_ID = 'outra-regiao';

export const CONFIGURED_DELIVERY_ZONES: DeliveryZoneOption[] = [
  ...DELIVERY_ZONES.map((zone, index) => ({
    ...zone,
    id: `zone-${index}-${zone.area.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    feeKnown: true,
  })),
  {
    id: OTHER_DELIVERY_ZONE_ID,
    area: 'Outra região',
    note: 'Taxa confirmada no WhatsApp',
    fee: 0,
    feeFormatted: 'A confirmar',
    feeKnown: false,
  },
];

/**
 * Formas de pagamento confirmadas pela hamburgueria.
 * Nenhuma forma de pagamento foi confirmada nos materiais originais do projeto;
 * preencha este array apenas com opções oficialmente aceitas pelo estabelecimento.
 * Exemplo quando confirmado:
 * { id: 'pix', label: 'Pix' },
 * { id: 'cartao', label: 'Cartão (crédito ou débito)' },
 * { id: 'dinheiro', label: 'Dinheiro', supportsChange: true },
 */
export const PAYMENT_METHODS: PaymentMethodConfig[] = [];

export const ADDON_ELIGIBLE_CATEGORIES: ReadonlySet<MenuItem['category']> = new Set([
  'gourmet-tradicionais',
  'gourmet-assinaturas',
  'gourmet-especiais',
  'hot-dog',
  'industrializados',
  'frango',
  'calabresa',
  'porcoes',
]);

export const ORDER_AVAILABLE_ADDONS: MenuItem[] = MENU_ITEMS.filter(
  (item) => item.category === 'adicionais'
);

export const CATEGORY_LABELS: Record<MenuItem['category'], string> = {
  'gourmet-tradicionais': 'Gourmet 180g · Tradicionais',
  'gourmet-assinaturas': 'Gourmet 180g · Assinaturas da Casa',
  'gourmet-especiais': 'Gourmet 180g · Especiais',
  'hot-dog': 'Hot-Dog',
  industrializados: 'Industrializados',
  frango: 'Frango',
  calabresa: 'Calabresa',
  porcoes: 'Porções',
  adicionais: 'Adicionais',
  bebidas: 'Bebidas',
};

export const STORE_ORDER_CONFIG = {
  orderBrandTitle: "JOTA'S HAMBURGS",
  displayName: BRAND_INFO.name,
  whatsappNumber: BRAND_INFO.whatsappNumber,
  phoneDisplay: BRAND_INFO.phoneDisplay,
  pickupAddress: BRAND_INFO.address.full,
  deliverySchedule: `${BRAND_INFO.hours.deliveryDays} · ${BRAND_INFO.hours.deliveryUntil}`,
  deliveryZones: CONFIGURED_DELIVERY_ZONES,
  paymentMethods: PAYMENT_METHODS,
  storageKeys: {
    cart: 'jotas_burger_cart_v1',
    checkout: 'jotas_burger_checkout_v1',
  },
} as const;
