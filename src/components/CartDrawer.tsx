import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  CONFIGURED_DELIVERY_ZONES,
  STORE_ORDER_CONFIG,
} from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import type { OrderMode } from '../types/order';
import {
  calculateCartSubtotal,
  calculateItemLineTotal,
  calculateOrderTotal,
  formatBRL,
  getDeliveryFeeInfo,
  parseCurrencyInput,
} from '../utils/orderCalculations';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
} from '../utils/whatsappOrderMessage';
import { WhatsAppIcon } from './SocialButtons';

interface FormErrors {
  customerName?: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  paymentMethodId?: string;
  changeFor?: string;
}

function formatCepInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    checkout,
    isDrawerOpen,
    drawerView,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    updateCheckout,
    openCustomizeEdit,
    closeCart,
    setDrawerView,
  } = useCart();

  const [removingId, setRemovingId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedMessage, setCopiedMessage] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const streetInputRef = useRef<HTMLInputElement>(null);
  const numberInputRef = useRef<HTMLInputElement>(null);
  const neighborhoodInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) {
      setConfirmClear(false);
      setErrors({});
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeCart]);

  const deliveryInfo = useMemo(
    () => getDeliveryFeeInfo(checkout.mode, checkout.address.zoneId),
    [checkout.mode, checkout.address.zoneId]
  );

  const orderTotal = useMemo(
    () => calculateOrderTotal(subtotal, deliveryInfo.fee),
    [subtotal, deliveryInfo.fee]
  );

  const selectedPaymentMethod = useMemo(
    () =>
      STORE_ORDER_CONFIG.paymentMethods.find(
        (m) => m.id === checkout.paymentMethodId
      ) ?? null,
    [checkout.paymentMethodId]
  );

  const whatsappMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, checkout),
    [items, checkout]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppOrderUrl(items, checkout),
    [items, checkout]
  );

  if (!isDrawerOpen) return null;

  const handleAnimatedRemove = (cartItemId: string) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      removeItem(cartItemId);
      return;
    }
    setRemovingId(cartItemId);
    window.setTimeout(() => {
      removeItem(cartItemId);
      setRemovingId((prev) => (prev === cartItemId ? null : prev));
    }, 180);
  };

  const handleModeChange = (mode: OrderMode) => {
    updateCheckout((prev) => ({ ...prev, mode }));
    setErrors((prev) => ({
      ...prev,
      street: undefined,
      number: undefined,
      neighborhood: undefined,
    }));
  };

  const validateCheckout = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!checkout.customerName.trim()) {
      nextErrors.customerName = 'Informe seu nome para identificar o pedido.';
    }

    if (checkout.mode === 'entrega') {
      if (!checkout.address.street.trim()) {
        nextErrors.street = 'Informe o endereço de entrega.';
      }
      if (!checkout.address.number.trim()) {
        nextErrors.number = 'Informe o número.';
      }
      if (!checkout.address.neighborhood.trim()) {
        nextErrors.neighborhood = 'Informe o bairro.';
      }
    }

    if (STORE_ORDER_CONFIG.paymentMethods.length > 0 && !checkout.paymentMethodId) {
      nextErrors.paymentMethodId = 'Selecione a forma de pagamento.';
    }

    if (selectedPaymentMethod?.supportsChange && checkout.needsChange) {
      const parsedChange = parseCurrencyInput(checkout.changeFor);
      if (parsedChange === null) {
        nextErrors.changeFor = 'Informe para qual valor precisa de troco.';
      } else if (parsedChange < orderTotal) {
        nextErrors.changeFor = `O valor para troco deve ser maior ou igual a ${formatBRL(orderTotal)}.`;
      }
    }

    setErrors(nextErrors);

    if (nextErrors.customerName) {
      nameInputRef.current?.focus();
    } else if (nextErrors.street) {
      streetInputRef.current?.focus();
    } else if (nextErrors.number) {
      numberInputRef.current?.focus();
    } else if (nextErrors.neighborhood) {
      neighborhoodInputRef.current?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  };

  const handleFinalizeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (items.length === 0) {
      event.preventDefault();
      return;
    }
    const isValid = validateCheckout();
    if (!isValid) {
      event.preventDefault();
      return;
    }
    setDrawerView('handoff');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Clipboard indisponível no contexto
    }
  };

  const handleBrowseMenu = () => {
    closeCart();
    const menuEl = document.getElementById('cardapio');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentSubtotal = calculateCartSubtotal(items);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho e finalização de pedido"
      className="fixed inset-0 z-50 flex justify-end bg-[#0A0908]/80 backdrop-blur-sm"
      onClick={closeCart}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[100dvh] w-full max-w-lg flex-col border-l border-white/10 bg-[#141210] text-[#F5F2EB] shadow-2xl"
      >
        {/* Cabeçalho do Drawer */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            {drawerView === 'checkout' && (
              <button
                type="button"
                onClick={() => setDrawerView('cart')}
                aria-label="Voltar para o carrinho"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141210] text-[#F5F2EB] transition-colors hover:border-[#E5A01D] hover:text-[#E5A01D]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E5A01D] uppercase">
                {STORE_ORDER_CONFIG.displayName}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                {drawerView === 'cart'
                  ? `Seu Pedido (${itemCount})`
                  : drawerView === 'checkout'
                    ? 'Finalizar Pedido'
                    : 'Concluir no WhatsApp'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#141210] text-[#F5F2EB] transition-colors hover:border-[#E5A01D] hover:text-[#E5A01D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* ETAPA 1 — RESUMO DO CARRINHO */}
        {drawerView === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center space-y-5 py-12 text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0A0908] text-[#E5A01D]">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                      Seu carrinho está vazio
                    </h3>
                    <p className="max-w-xs text-sm leading-relaxed text-[#A8A095]">
                      Escolha hambúrgueres, porções, adicionais ou bebidas no cardápio
                      para montar seu pedido.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleBrowseMenu}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#E5A01D] px-6 py-3 text-xs font-bold tracking-wider text-[#0A0908] uppercase transition-colors hover:bg-[#f0b035]"
                  >
                    Explorar cardápio
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((cartItem) => {
                    const lineTotal = calculateItemLineTotal(cartItem);
                    const isRemoving = removingId === cartItem.cartItemId;

                    return (
                      <div
                        key={cartItem.cartItemId}
                        className={`rounded-xl border border-white/[0.08] bg-[#0A0908] p-4 transition-all duration-200 ${
                          isRemoving ? 'translate-x-4 opacity-0' : 'opacity-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <h3 className="font-display text-xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                              {cartItem.name}
                              {cartItem.subtitle ? (
                                <span className="ml-2 font-sans text-xs font-medium tracking-wider text-[#A8A095] uppercase">
                                  {cartItem.subtitle}
                                </span>
                              ) : null}
                            </h3>

                            {cartItem.addons.length > 0 && (
                              <ul className="space-y-0.5 text-xs text-[#A8A095]">
                                {cartItem.addons.map((addon) => (
                                  <li key={addon.id}>
                                    + {addon.quantity}x {addon.name} (
                                    <span className="tabular-nums">
                                      {formatBRL(addon.price * addon.quantity)}
                                    </span>
                                    )
                                  </li>
                                ))}
                              </ul>
                            )}

                            {cartItem.notes.trim() && (
                              <p className="text-xs italic text-[#E5A01D]/90">
                                Obs.: {cartItem.notes.trim()}
                              </p>
                            )}
                          </div>

                          <span className="font-display text-xl font-bold text-[#E5A01D] tabular-nums shrink-0">
                            {formatBRL(lineTotal)}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
                          <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#141210] p-0.5">
                            <button
                              type="button"
                              onClick={() => decrementItem(cartItem.cartItemId)}
                              aria-label={`Diminuir quantidade de ${cartItem.name}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#F5F2EB] transition-colors hover:bg-[#1C1916]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center font-display text-lg font-bold text-[#F5F2EB] tabular-nums">
                              {cartItem.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => incrementItem(cartItem.cartItemId)}
                              aria-label={`Aumentar quantidade de ${cartItem.name}`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#E5A01D] transition-colors hover:bg-[#1C1916]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openCustomizeEdit(cartItem)}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#E5A01D]/60 hover:text-[#E5A01D]"
                            >
                              <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Editar</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleAnimatedRemove(cartItem.cartItemId)}
                              aria-label={`Remover ${cartItem.name} do carrinho`}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-[#A8A095] transition-colors hover:border-red-500/40 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remover</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-1 text-right">
                    {!confirmClear ? (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        className="text-xs font-medium text-[#A8A095] underline underline-offset-4 transition-colors hover:text-[#F5F2EB]"
                      >
                        Limpar carrinho
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-3 text-xs">
                        <span className="text-[#A8A095]">Esvaziar todo o pedido?</span>
                        <button
                          type="button"
                          onClick={() => {
                            clearCart();
                            setConfirmClear(false);
                          }}
                          className="font-semibold text-red-400 hover:text-red-300"
                        >
                          Sim, limpar
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="font-medium text-[#F5F2EB] hover:text-[#E5A01D]"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#A8A095]">Subtotal dos itens</span>
                  <span className="font-display text-2xl font-bold text-[#E5A01D] tabular-nums">
                    {formatBRL(currentSubtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#A8A095]">
                  Entrega ou retirada e taxa correspondente serão selecionadas na próxima
                  etapa.
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerView('checkout')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#E5A01D] px-6 py-3.5 text-sm font-bold tracking-wider text-[#0A0908] uppercase transition-all duration-200 hover:bg-[#f0b035] active:scale-[0.98]"
                >
                  Continuar para finalizar
                </button>
              </div>
            )}
          </>
        )}

        {/* ETAPA 2 — CHECKOUT */}
        {drawerView === 'checkout' && (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Nome do cliente */}
              <div className="space-y-2">
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold tracking-[0.2em] text-[#E5A01D] uppercase"
                >
                  1. Seu nome *
                </label>
                <input
                  ref={nameInputRef}
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={checkout.customerName}
                  onChange={(e) => {
                    updateCheckout((prev) => ({ ...prev, customerName: e.target.value }));
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  placeholder="Digite seu nome completo"
                  className="min-h-[46px] w-full rounded-xl border border-white/10 bg-[#0A0908] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/55 focus:border-[#E5A01D] focus:outline-none"
                />
                {errors.customerName && (
                  <p className="text-xs text-red-400">{errors.customerName}</p>
                )}
              </div>

              {/* Modalidade */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E5A01D] uppercase">
                  2. Modalidade do pedido *
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleModeChange('entrega')}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all sm:text-sm ${
                      checkout.mode === 'entrega'
                        ? 'border-[#E5A01D] bg-[#E5A01D] text-[#0A0908]'
                        : 'border-white/10 bg-[#0A0908] text-[#A8A095] hover:border-white/25 hover:text-[#F5F2EB]'
                    }`}
                  >
                    <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Entrega</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleModeChange('retirada')}
                    className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all sm:text-sm ${
                      checkout.mode === 'retirada'
                        ? 'border-[#E5A01D] bg-[#E5A01D] text-[#0A0908]'
                        : 'border-white/10 bg-[#0A0908] text-[#A8A095] hover:border-white/25 hover:text-[#F5F2EB]'
                    }`}
                  >
                    <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Retirada no local</span>
                  </button>
                </div>
              </div>

              {/* Endereço de Entrega OU Retirada */}
              {checkout.mode === 'entrega' ? (
                <div className="space-y-4 rounded-xl border border-white/[0.08] bg-[#0A0908] p-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#E5A01D] uppercase">
                      Região e Taxa de Entrega
                    </p>
                    <p className="text-xs text-[#A8A095]">
                      Entregas confirmadas: {STORE_ORDER_CONFIG.deliverySchedule}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {CONFIGURED_DELIVERY_ZONES.map((zone) => {
                      const active = checkout.address.zoneId === zone.id;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() =>
                            updateCheckout((prev) => ({
                              ...prev,
                              address: { ...prev.address, zoneId: zone.id },
                            }))
                          }
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? 'border-[#E5A01D] bg-[#E5A01D]/10 text-[#F5F2EB]'
                              : 'border-white/[0.08] bg-[#141210] text-[#A8A095] hover:border-white/20 hover:text-[#F5F2EB]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F5F2EB]">
                              {zone.area}
                            </p>
                            {zone.note && (
                              <p className="text-[11px] text-[#A8A095]">{zone.note}</p>
                            )}
                          </div>
                          <span className="font-display text-base font-bold text-[#E5A01D] tabular-nums shrink-0">
                            {zone.feeFormatted}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-3 pt-2 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="checkout-cep" className="block text-xs text-[#A8A095]">
                        CEP (opcional)
                      </label>
                      <input
                        id="checkout-cep"
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        value={checkout.address.cep}
                        onChange={(e) =>
                          updateCheckout((prev) => ({
                            ...prev,
                            address: {
                              ...prev.address,
                              cep: formatCepInput(e.target.value),
                            },
                          }))
                        }
                        placeholder="00000-000"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="checkout-street" className="block text-xs text-[#A8A095]">
                        Endereço (Rua / Avenida) *
                      </label>
                      <input
                        ref={streetInputRef}
                        id="checkout-street"
                        type="text"
                        autoComplete="street-address"
                        value={checkout.address.street}
                        onChange={(e) => {
                          updateCheckout((prev) => ({
                            ...prev,
                            address: { ...prev.address, street: e.target.value },
                          }));
                          if (errors.street) {
                            setErrors((prev) => ({ ...prev, street: undefined }));
                          }
                        }}
                        placeholder="Nome da rua ou avenida"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                      {errors.street && (
                        <p className="text-xs text-red-400">{errors.street}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="checkout-number" className="block text-xs text-[#A8A095]">
                        Número *
                      </label>
                      <input
                        ref={numberInputRef}
                        id="checkout-number"
                        type="text"
                        value={checkout.address.number}
                        onChange={(e) => {
                          updateCheckout((prev) => ({
                            ...prev,
                            address: { ...prev.address, number: e.target.value },
                          }));
                          if (errors.number) {
                            setErrors((prev) => ({ ...prev, number: undefined }));
                          }
                        }}
                        placeholder="Ex.: 44"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                      {errors.number && (
                        <p className="text-xs text-red-400">{errors.number}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-neighborhood"
                        className="block text-xs text-[#A8A095]"
                      >
                        Bairro *
                      </label>
                      <input
                        ref={neighborhoodInputRef}
                        id="checkout-neighborhood"
                        type="text"
                        value={checkout.address.neighborhood}
                        onChange={(e) => {
                          updateCheckout((prev) => ({
                            ...prev,
                            address: { ...prev.address, neighborhood: e.target.value },
                          }));
                          if (errors.neighborhood) {
                            setErrors((prev) => ({ ...prev, neighborhood: undefined }));
                          }
                        }}
                        placeholder="Nome do bairro"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                      {errors.neighborhood && (
                        <p className="text-xs text-red-400">{errors.neighborhood}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-complement"
                        className="block text-xs text-[#A8A095]"
                      >
                        Complemento (opcional)
                      </label>
                      <input
                        id="checkout-complement"
                        type="text"
                        value={checkout.address.complement}
                        onChange={(e) =>
                          updateCheckout((prev) => ({
                            ...prev,
                            address: { ...prev.address, complement: e.target.value },
                          }))
                        }
                        placeholder="Casa, apto, bloco"
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-reference"
                        className="block text-xs text-[#A8A095]"
                      >
                        Referência (opcional)
                      </label>
                      <input
                        id="checkout-reference"
                        type="text"
                        value={checkout.address.reference}
                        onChange={(e) =>
                          updateCheckout((prev) => ({
                            ...prev,
                            address: { ...prev.address, reference: e.target.value },
                          }))
                        }
                        placeholder="Próximo a..."
                        className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#0A0908] p-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5A01D]/30 bg-[#141210] text-[#E5A01D]"
                  >
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold tracking-[0.18em] text-[#E5A01D] uppercase">
                      Endereço oficial para retirada
                    </p>
                    <p className="text-sm leading-relaxed text-[#F5F2EB]">
                      {STORE_ORDER_CONFIG.pickupAddress}
                    </p>
                  </div>
                </div>
              )}

              {/* Forma de pagamento */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E5A01D] uppercase">
                  3. Forma de pagamento
                </p>

                {STORE_ORDER_CONFIG.paymentMethods.length > 0 ? (
                  <div className="space-y-2.5">
                    <div className="grid gap-2">
                      {STORE_ORDER_CONFIG.paymentMethods.map((method) => {
                        const active = checkout.paymentMethodId === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => {
                              updateCheckout((prev) => ({
                                ...prev,
                                paymentMethodId: method.id,
                                needsChange: method.supportsChange
                                  ? prev.needsChange
                                  : false,
                                changeFor: method.supportsChange ? prev.changeFor : '',
                              }));
                              if (errors.paymentMethodId) {
                                setErrors((prev) => ({
                                  ...prev,
                                  paymentMethodId: undefined,
                                }));
                              }
                            }}
                            className={`flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                              active
                                ? 'border-[#E5A01D] bg-[#E5A01D]/15 text-[#F5F2EB]'
                                : 'border-white/10 bg-[#0A0908] text-[#A8A095] hover:border-white/25 hover:text-[#F5F2EB]'
                            }`}
                          >
                            <span>{method.label}</span>
                            {active && (
                              <Check className="h-4 w-4 text-[#E5A01D]" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {errors.paymentMethodId && (
                      <p className="text-xs text-red-400">{errors.paymentMethodId}</p>
                    )}

                    {selectedPaymentMethod?.supportsChange && (
                      <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#0A0908] p-4">
                        <p className="text-xs font-semibold text-[#F5F2EB]">
                          Precisa de troco?
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              updateCheckout((prev) => ({
                                ...prev,
                                needsChange: false,
                                changeFor: '',
                              }));
                              setErrors((prev) => ({ ...prev, changeFor: undefined }));
                            }}
                            className={`min-h-[42px] rounded-lg border text-xs font-semibold uppercase ${
                              !checkout.needsChange
                                ? 'border-[#E5A01D] bg-[#E5A01D] text-[#0A0908]'
                                : 'border-white/10 bg-[#141210] text-[#A8A095]'
                            }`}
                          >
                            Não precisa
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateCheckout((prev) => ({ ...prev, needsChange: true }))
                            }
                            className={`min-h-[42px] rounded-lg border text-xs font-semibold uppercase ${
                              checkout.needsChange
                                ? 'border-[#E5A01D] bg-[#E5A01D] text-[#0A0908]'
                                : 'border-white/10 bg-[#141210] text-[#A8A095]'
                            }`}
                          >
                            Sim, preciso
                          </button>
                        </div>

                        {checkout.needsChange && (
                          <div className="space-y-1.5">
                            <label
                              htmlFor="checkout-change-for"
                              className="block text-xs text-[#A8A095]"
                            >
                              Troco para qual valor? (R$) *
                            </label>
                            <input
                              id="checkout-change-for"
                              type="text"
                              inputMode="decimal"
                              value={checkout.changeFor}
                              onChange={(e) => {
                                updateCheckout((prev) => ({
                                  ...prev,
                                  changeFor: e.target.value,
                                }));
                                if (errors.changeFor) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    changeFor: undefined,
                                  }));
                                }
                              }}
                              placeholder="Ex.: 100,00"
                              className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#141210] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/50 focus:border-[#E5A01D] focus:outline-none"
                            />
                            {errors.changeFor && (
                              <p className="text-xs text-red-400">{errors.changeFor}</p>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/[0.08] bg-[#0A0908] p-4 text-xs leading-relaxed text-[#A8A095]">
                    As formas de pagamento aceitas serão combinadas diretamente com a{' '}
                    <span className="font-semibold text-[#F5F2EB]">
                      {STORE_ORDER_CONFIG.displayName}
                    </span>{' '}
                    no WhatsApp ao confirmar o pedido.
                  </div>
                )}
              </div>

              {/* Resumo Financeiro */}
              <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#0A0908] p-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#E5A01D] uppercase">
                  Resumo financeiro
                </p>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#A8A095]">Subtotal</span>
                  <span className="font-semibold text-[#F5F2EB] tabular-nums">
                    {formatBRL(currentSubtotal)}
                  </span>
                </div>
                {checkout.mode === 'entrega' && (
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-[#A8A095]">Taxa de entrega</span>
                    <span className="text-right font-medium text-[#F5F2EB] tabular-nums">
                      {deliveryInfo.feeLabel}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-white/[0.08] pt-2.5">
                  <span className="font-display text-lg font-bold tracking-wide text-[#F5F2EB] uppercase">
                    Total
                  </span>
                  <div className="text-right">
                    <span className="font-display text-2xl font-bold text-[#E5A01D] tabular-nums">
                      {formatBRL(orderTotal)}
                    </span>
                    {checkout.mode === 'entrega' && deliveryInfo.fee === null && (
                      <p className="text-[11px] text-[#A8A095]">
                        + taxa de entrega a confirmar
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Botão final para WhatsApp */}
            <div className="space-y-2.5 border-t border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
              <p className="text-[11px] leading-relaxed text-[#A8A095]">
                Ao clicar abaixo, o WhatsApp será aberto com seu pedido preenchido. Confira
                os detalhes e toque em <strong className="text-[#F5F2EB]">Enviar</strong>{' '}
                para que a hamburgueria confirme seu pedido.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleFinalizeClick}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase shadow-[0_10px_26px_-8px_rgba(37,211,102,0.45)] transition-all duration-200 hover:bg-[#20bd5a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Finalizar pedido no WhatsApp</span>
              </a>
            </div>
          </>
        )}

        {/* ETAPA 3 — REVISÃO / CONFIRMAÇÃO DE ABERTURA DO WHATSAPP */}
        {drawerView === 'handoff' && (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="rounded-xl border border-[#E5A01D]/40 bg-[#0A0908] p-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#E5A01D] uppercase">
                  Confira e envie no WhatsApp
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                  Pedido preparado para envio
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8A095]">
                  O WhatsApp da {STORE_ORDER_CONFIG.displayName} (
                  <span className="text-[#F5F2EB] tabular-nums">
                    {STORE_ORDER_CONFIG.phoneDisplay}
                  </span>
                  ) foi aberto com sua mensagem. Toque em{' '}
                  <strong className="text-[#F5F2EB]">Enviar</strong> no aplicativo para
                  concluir e aguarde a confirmação da hamburgueria.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#A8A095] uppercase">
                    Mensagem gerada
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0908] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] transition-colors hover:border-[#E5A01D] hover:text-[#E5A01D]"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E5A01D]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="max-h-72 overflow-y-auto rounded-xl border border-white/[0.08] bg-[#0A0908] p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#F5F2EB]/90">
                  {whatsappMessage}
                </pre>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#20bd5a]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Abrir WhatsApp novamente</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDrawerView('checkout')}
                  className="min-h-[44px] rounded-xl border border-white/10 bg-[#141210] px-4 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-white/25"
                >
                  Editar pedido
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    closeCart();
                  }}
                  className="min-h-[44px] rounded-xl border border-[#E5A01D]/50 bg-[#E5A01D]/15 px-4 py-2.5 text-xs font-semibold text-[#E5A01D] transition-colors hover:bg-[#E5A01D] hover:text-[#0A0908]"
                >
                  Limpar carrinho
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
