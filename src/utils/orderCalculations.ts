import {
  ADDON_ELIGIBLE_CATEGORIES,
  CONFIGURED_DELIVERY_ZONES,
  STORE_ORDER_CONFIG,
} from '../config/storeConfig';
import type { MenuItem } from '../data/jotasData';
import type { CartItem, OrderMode, SelectedAddon } from '../types/order';

function toCents(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100);
}

function fromCents(cents: number): number {
  return Math.round(cents) / 100;
}

export function formatBRL(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0;
  return safe.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function isItemCustomizableWithAddons(category: MenuItem['category']): boolean {
  return ADDON_ELIGIBLE_CATEGORIES.has(category);
}

export function normalizeSelectedAddons(addons: SelectedAddon[]): SelectedAddon[] {
  return addons
    .filter((addon) => addon.quantity > 0 && Number.isFinite(addon.price) && addon.price >= 0)
    .map((addon) => ({
      ...addon,
      quantity: Math.floor(addon.quantity),
    }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function buildCartSignature(
  productId: string,
  addons: SelectedAddon[],
  notes: string
): string {
  const normalizedAddons = normalizeSelectedAddons(addons)
    .map((addon) => `${addon.id}:${addon.quantity}`)
    .join('|');
  const normalizedNotes = notes.trim();
  return `${productId}__[${normalizedAddons}]__[${normalizedNotes}]`;
}

export function calculateAddonsUnitTotal(addons: SelectedAddon[]): number {
  const cents = addons.reduce((acc, addon) => {
    if (addon.quantity <= 0) return acc;
    return acc + toCents(addon.price) * Math.floor(addon.quantity);
  }, 0);
  return fromCents(cents);
}

export function calculateItemUnitPrice(basePrice: number, addons: SelectedAddon[]): number {
  const baseCents = toCents(basePrice);
  const addonsCents = toCents(calculateAddonsUnitTotal(addons));
  return fromCents(baseCents + addonsCents);
}

export function calculateItemLineTotal(item: Pick<CartItem, 'basePrice' | 'addons' | 'quantity'>): number {
  const unitCents = toCents(calculateItemUnitPrice(item.basePrice, item.addons));
  const safeQty = Math.max(1, Math.floor(item.quantity));
  return fromCents(unitCents * safeQty);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  const totalCents = items.reduce(
    (sum, item) => sum + toCents(calculateItemLineTotal(item)),
    0
  );
  return fromCents(totalCents);
}

export function calculateCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + Math.max(0, Math.floor(item.quantity)), 0);
}

export function getDeliveryFeeInfo(
  mode: OrderMode,
  zoneId: string
): {
  fee: number | null;
  feeLabel: string;
  zoneLabel: string;
} {
  if (mode === 'retirada') {
    return {
      fee: 0,
      feeLabel: 'Sem taxa (Retirada)',
      zoneLabel: 'Retirada no local',
    };
  }

  const matchedZone =
    CONFIGURED_DELIVERY_ZONES.find((z) => z.id === zoneId) ??
    STORE_ORDER_CONFIG.deliveryZones[0];

  if (!matchedZone || !matchedZone.feeKnown) {
    return {
      fee: null,
      feeLabel: 'A confirmar pela hamburgueria no WhatsApp',
      zoneLabel: matchedZone?.area ?? 'Outra região',
    };
  }

  return {
    fee: matchedZone.fee,
    feeLabel: formatBRL(matchedZone.fee),
    zoneLabel: matchedZone.note
      ? `${matchedZone.area} (${matchedZone.note})`
      : matchedZone.area,
  };
}

export function calculateOrderTotal(subtotal: number, deliveryFee: number | null): number {
  const subtotalCents = toCents(subtotal);
  const feeCents = deliveryFee !== null ? toCents(deliveryFee) : 0;
  return fromCents(subtotalCents + feeCents);
}

export function parseCurrencyInput(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.,]/g, '').trim();
  if (!cleaned) return null;
  const normalized = cleaned.includes(',')
    ? cleaned.replace(/\./g, '').replace(',', '.')
    : cleaned;
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}
