import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORE_ORDER_CONFIG } from '../config/storeConfig';
import { MENU_ITEMS, type MenuItem } from '../data/jotasData';
import type {
  CartDrawerView,
  CartItem,
  CheckoutFormData,
  SelectedAddon,
} from '../types/order';
import {
  buildCartSignature,
  calculateCartItemCount,
  calculateCartSubtotal,
  normalizeSelectedAddons,
} from '../utils/orderCalculations';

type CustomizingTarget =
  | { mode: 'add'; item: MenuItem }
  | { mode: 'edit'; cartItem: CartItem; item: MenuItem }
  | null;

interface CartAddedFeedback {
  itemName: string;
  quantity: number;
  timestamp: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  checkout: CheckoutFormData;
  isDrawerOpen: boolean;
  drawerView: CartDrawerView;
  customizingTarget: CustomizingTarget;
  lastAddedFeedback: CartAddedFeedback | null;
  addItem: (
    item: MenuItem,
    quantity: number,
    addons: SelectedAddon[],
    notes: string
  ) => void;
  updateCartItem: (
    cartItemId: string,
    quantity: number,
    addons: SelectedAddon[],
    notes: string
  ) => void;
  incrementItem: (cartItemId: string) => void;
  decrementItem: (cartItemId: string) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
  updateCheckout: (updater: (prev: CheckoutFormData) => CheckoutFormData) => void;
  openCustomizeNew: (item: MenuItem) => void;
  openCustomizeEdit: (cartItem: CartItem) => void;
  closeCustomize: () => void;
  openCart: (view?: CartDrawerView) => void;
  closeCart: () => void;
  setDrawerView: (view: CartDrawerView) => void;
  getProductQuantityInCart: (productId: string) => number;
}

const DEFAULT_CHECKOUT: CheckoutFormData = {
  customerName: '',
  mode: 'entrega',
  address: {
    zoneId: STORE_ORDER_CONFIG.deliveryZones[0]?.id ?? '',
    cep: '',
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
    reference: '',
  },
  paymentMethodId: STORE_ORDER_CONFIG.paymentMethods[0]?.id ?? '',
  needsChange: false,
  changeFor: '',
};

function generateCartItemId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `item_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function loadStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORE_ORDER_CONFIG.storageKeys.cart);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((entry): entry is CartItem => {
        return (
          typeof entry === 'object' &&
          entry !== null &&
          typeof (entry as CartItem).cartItemId === 'string' &&
          typeof (entry as CartItem).productId === 'string' &&
          typeof (entry as CartItem).name === 'string' &&
          typeof (entry as CartItem).basePrice === 'number' &&
          Number.isFinite((entry as CartItem).basePrice) &&
          typeof (entry as CartItem).quantity === 'number' &&
          (entry as CartItem).quantity >= 1 &&
          Array.isArray((entry as CartItem).addons)
        );
      })
      .map((entry) => {
        const cleanAddons = normalizeSelectedAddons(entry.addons);
        const cleanNotes = typeof entry.notes === 'string' ? entry.notes.trim() : '';
        return {
          ...entry,
          quantity: Math.max(1, Math.floor(entry.quantity)),
          addons: cleanAddons,
          notes: cleanNotes,
          signature: buildCartSignature(entry.productId, cleanAddons, cleanNotes),
        };
      });
  } catch {
    return [];
  }
}

function loadStoredCheckout(): CheckoutFormData {
  if (typeof window === 'undefined') return DEFAULT_CHECKOUT;
  try {
    const raw = window.localStorage.getItem(STORE_ORDER_CONFIG.storageKeys.checkout);
    if (!raw) return DEFAULT_CHECKOUT;
    const parsed = JSON.parse(raw) as Partial<CheckoutFormData> | null;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_CHECKOUT;

    const validZoneIds = new Set(STORE_ORDER_CONFIG.deliveryZones.map((z) => z.id));
    const storedZoneId = parsed.address?.zoneId;
    const validPaymentIds = new Set(STORE_ORDER_CONFIG.paymentMethods.map((m) => m.id));
    const storedPaymentId = parsed.paymentMethodId;

    return {
      customerName: typeof parsed.customerName === 'string' ? parsed.customerName : '',
      mode: parsed.mode === 'retirada' ? 'retirada' : 'entrega',
      address: {
        zoneId:
          storedZoneId && validZoneIds.has(storedZoneId)
            ? storedZoneId
            : DEFAULT_CHECKOUT.address.zoneId,
        cep: typeof parsed.address?.cep === 'string' ? parsed.address.cep : '',
        street: typeof parsed.address?.street === 'string' ? parsed.address.street : '',
        number: typeof parsed.address?.number === 'string' ? parsed.address.number : '',
        neighborhood:
          typeof parsed.address?.neighborhood === 'string'
            ? parsed.address.neighborhood
            : '',
        complement:
          typeof parsed.address?.complement === 'string'
            ? parsed.address.complement
            : '',
        reference:
          typeof parsed.address?.reference === 'string' ? parsed.address.reference : '',
      },
      paymentMethodId:
        storedPaymentId && validPaymentIds.has(storedPaymentId)
          ? storedPaymentId
          : DEFAULT_CHECKOUT.paymentMethodId,
      needsChange: Boolean(parsed.needsChange),
      changeFor: typeof parsed.changeFor === 'string' ? parsed.changeFor : '',
    };
  } catch {
    return DEFAULT_CHECKOUT;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadStoredCart());
  const [checkout, setCheckout] = useState<CheckoutFormData>(() => loadStoredCheckout());
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerView, setDrawerView] = useState<CartDrawerView>('cart');
  const [customizingTarget, setCustomizingTarget] = useState<CustomizingTarget>(null);
  const [lastAddedFeedback, setLastAddedFeedback] =
    useState<CartAddedFeedback | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORE_ORDER_CONFIG.storageKeys.cart,
        JSON.stringify(items)
      );
    } catch {
      // Ignora caso localStorage esteja indisponível
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORE_ORDER_CONFIG.storageKeys.checkout,
        JSON.stringify(checkout)
      );
    } catch {
      // Ignora caso localStorage esteja indisponível
    }
  }, [checkout]);

  useEffect(() => {
    if (!lastAddedFeedback) return;
    const timer = window.setTimeout(() => {
      setLastAddedFeedback(null);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [lastAddedFeedback]);

  const addItem = useCallback(
    (item: MenuItem, quantity: number, addons: SelectedAddon[], notes: string) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      const normalizedAddons = normalizeSelectedAddons(addons);
      const trimmedNotes = notes.trim();
      const signature = buildCartSignature(item.id, normalizedAddons, trimmedNotes);

      setItems((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.signature === signature);
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex
              ? { ...entry, quantity: entry.quantity + safeQuantity }
              : entry
          );
        }

        const newEntry: CartItem = {
          cartItemId: generateCartItemId(),
          signature,
          productId: item.id,
          name: item.name,
          subtitle: item.subtitle,
          category: item.category,
          photo: item.photo,
          basePrice: item.price,
          quantity: safeQuantity,
          addons: normalizedAddons,
          notes: trimmedNotes,
        };
        return [...prev, newEntry];
      });

      setLastAddedFeedback({
        itemName: item.name,
        quantity: safeQuantity,
        timestamp: Date.now(),
      });
    },
    []
  );

  const updateCartItem = useCallback(
    (
      cartItemId: string,
      quantity: number,
      addons: SelectedAddon[],
      notes: string
    ) => {
      const safeQuantity = Math.max(1, Math.floor(quantity));
      const normalizedAddons = normalizeSelectedAddons(addons);
      const trimmedNotes = notes.trim();

      setItems((prev) =>
        prev.map((entry) => {
          if (entry.cartItemId !== cartItemId) return entry;
          return {
            ...entry,
            quantity: safeQuantity,
            addons: normalizedAddons,
            notes: trimmedNotes,
            signature: buildCartSignature(entry.productId, normalizedAddons, trimmedNotes),
          };
        })
      );
    },
    []
  );

  const incrementItem = useCallback((cartItemId: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.cartItemId === cartItemId
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry
      )
    );
  }, []);

  const decrementItem = useCallback((cartItemId: string) => {
    setItems((prev) =>
      prev.flatMap((entry) => {
        if (entry.cartItemId !== cartItemId) return [entry];
        if (entry.quantity <= 1) return [];
        return [{ ...entry, quantity: entry.quantity - 1 }];
      })
    );
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const updateCheckout = useCallback(
    (updater: (prev: CheckoutFormData) => CheckoutFormData) => {
      setCheckout((prev) => updater(prev));
    },
    []
  );

  const openCustomizeNew = useCallback((item: MenuItem) => {
    setCustomizingTarget({ mode: 'add', item });
  }, []);

  const openCustomizeEdit = useCallback((cartItem: CartItem) => {
    const matchedItem: MenuItem = MENU_ITEMS.find((m) => m.id === cartItem.productId) ?? {
      id: cartItem.productId,
      name: cartItem.name,
      subtitle: cartItem.subtitle,
      price: cartItem.basePrice,
      priceFormatted: '',
      category: cartItem.category,
      photo: cartItem.photo,
    };
    setCustomizingTarget({ mode: 'edit', cartItem, item: matchedItem });
  }, []);

  const closeCustomize = useCallback(() => {
    setCustomizingTarget(null);
  }, []);

  const openCart = useCallback((view: CartDrawerView = 'cart') => {
    setDrawerView(view);
    setIsDrawerOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const itemCount = useMemo(() => calculateCartItemCount(items), [items]);
  const subtotal = useMemo(() => calculateCartSubtotal(items), [items]);

  const productQuantities = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((entry) => {
      counts.set(entry.productId, (counts.get(entry.productId) ?? 0) + entry.quantity);
    });
    return counts;
  }, [items]);

  const getProductQuantityInCart = useCallback(
    (productId: string) => productQuantities.get(productId) ?? 0,
    [productQuantities]
  );

  const value: CartContextValue = {
    items,
    itemCount,
    subtotal,
    checkout,
    isDrawerOpen,
    drawerView,
    customizingTarget,
    lastAddedFeedback,
    addItem,
    updateCartItem,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    updateCheckout,
    openCustomizeNew,
    openCustomizeEdit,
    closeCustomize,
    openCart,
    closeCart,
    setDrawerView,
    getProductQuantityInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart deve ser utilizado dentro de CartProvider.');
  }
  return ctx;
}
