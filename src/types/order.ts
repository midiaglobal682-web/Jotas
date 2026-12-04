import type { MenuItem } from '../data/jotasData';

export interface SelectedAddon {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartItem {
  cartItemId: string;
  signature: string;
  productId: string;
  name: string;
  subtitle?: string;
  category: MenuItem['category'];
  photo?: string;
  basePrice: number;
  quantity: number;
  addons: SelectedAddon[];
  notes: string;
}

export type OrderMode = 'entrega' | 'retirada';

export interface DeliveryAddress {
  zoneId: string;
  cep: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
}

export interface PaymentMethodConfig {
  id: string;
  label: string;
  supportsChange?: boolean;
}

export interface CheckoutFormData {
  customerName: string;
  mode: OrderMode;
  address: DeliveryAddress;
  paymentMethodId: string;
  needsChange: boolean;
  changeFor: string;
}

export type CartDrawerView = 'cart' | 'checkout' | 'handoff';
