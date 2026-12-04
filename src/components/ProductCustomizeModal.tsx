import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  ORDER_AVAILABLE_ADDONS,
} from '../config/storeConfig';
import { useCart } from '../context/CartContext';
import type { SelectedAddon } from '../types/order';
import {
  calculateAddonsUnitTotal,
  calculateItemUnitPrice,
  formatBRL,
  isItemCustomizableWithAddons,
} from '../utils/orderCalculations';

export function ProductCustomizeModal() {
  const { customizingTarget, closeCustomize, addItem, updateCartItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [addonQuantities, setAddonQuantities] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!customizingTarget) return;

    setImgError(false);

    if (customizingTarget.mode === 'edit') {
      setQuantity(customizingTarget.cartItem.quantity);
      const initialMap: Record<string, number> = {};
      customizingTarget.cartItem.addons.forEach((addon) => {
        initialMap[addon.id] = addon.quantity;
      });
      setAddonQuantities(initialMap);
      setNotes(customizingTarget.cartItem.notes);
    } else {
      setQuantity(1);
      setAddonQuantities({});
      setNotes('');
    }
  }, [customizingTarget]);

  useEffect(() => {
    if (!customizingTarget) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCustomize();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [customizingTarget, closeCustomize]);

  const item = customizingTarget?.item ?? null;
  const allowAddons = item ? isItemCustomizableWithAddons(item.category) : false;

  const selectedAddons: SelectedAddon[] = useMemo(() => {
    if (!allowAddons) return [];
    return ORDER_AVAILABLE_ADDONS.reduce<SelectedAddon[]>((acc, addon) => {
      const qty = addonQuantities[addon.id] ?? 0;
      if (qty > 0) {
        acc.push({
          id: addon.id,
          name: addon.name,
          price: addon.price,
          quantity: qty,
        });
      }
      return acc;
    }, []);
  }, [allowAddons, addonQuantities]);

  if (!customizingTarget || !item) return null;

  const addonsUnitTotal = calculateAddonsUnitTotal(selectedAddons);
  const unitPrice = calculateItemUnitPrice(item.price, selectedAddons);
  const lineTotal = unitPrice * quantity;

  const handleAddonChange = (addonId: string, delta: number) => {
    setAddonQuantities((prev) => {
      const current = prev[addonId] ?? 0;
      const next = Math.max(0, Math.min(10, current + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[addonId];
        return copy;
      }
      return { ...prev, [addonId]: next };
    });
  };

  const handleConfirm = () => {
    if (customizingTarget.mode === 'edit') {
      updateCartItem(
        customizingTarget.cartItem.cartItemId,
        quantity,
        selectedAddons,
        notes
      );
    } else {
      addItem(item, quantity, selectedAddons, notes);
    }
    closeCustomize();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0A0908]/85 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={closeCustomize}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-[#141210] text-[#F5F2EB] shadow-2xl sm:max-h-[88vh] sm:rounded-2xl"
      >
        {/* Cabeçalho Fixo */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E5A01D] uppercase">
              {CATEGORY_LABELS[item.category]}
            </p>
            <h3
              id="customize-modal-title"
              className="font-display text-2xl leading-tight font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-3xl"
            >
              {item.name}
              {item.subtitle ? (
                <span className="ml-2 font-sans text-xs font-medium tracking-[0.14em] text-[#A8A095] uppercase">
                  {item.subtitle}
                </span>
              ) : null}
            </h3>
            <p className="font-display text-xl font-bold text-[#E5A01D] tabular-nums">
              {formatBRL(item.price)}
            </p>
          </div>

          <button
            type="button"
            onClick={closeCustomize}
            aria-label="Fechar janela de personalização"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0A0908] text-[#F5F2EB] transition-colors hover:border-[#E5A01D] hover:text-[#E5A01D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Corpo com Rolagem */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Fotografia real quando disponível */}
          {item.photo && !imgError && (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0A0908]">
              <img
                src={item.photo}
                alt={item.photoAlt ?? item.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          {/* Ingredientes confirmados */}
          {item.ingredients && (
            <div className="border-b border-white/[0.08] pb-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#A8A095] uppercase">
                Descrição do cardápio
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F5F2EB]/90 sm:text-base">
                {item.ingredients}
              </p>
            </div>
          )}

          {/* Adicionais Individuais (apenas categorias aplicáveis) */}
          {allowAddons && (
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                    Adicionais
                  </h4>
                  <p className="text-xs text-[#A8A095]">
                    Escolha extras opcionais para esta unidade
                  </p>
                </div>
                {addonsUnitTotal > 0 && (
                  <span className="text-xs font-semibold text-[#E5A01D] tabular-nums">
                    + {formatBRL(addonsUnitTotal)} / un.
                  </span>
                )}
              </div>

              <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#0A0908]">
                {ORDER_AVAILABLE_ADDONS.map((addon) => {
                  const addonQty = addonQuantities[addon.id] ?? 0;
                  return (
                    <div
                      key={addon.id}
                      className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        addonQty > 0 ? 'bg-[#E5A01D]/[0.06]' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F2EB]">
                          {addon.name}
                        </p>
                        <p className="text-xs font-semibold text-[#E5A01D] tabular-nums">
                          + {addon.priceFormatted}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAddonChange(addon.id, -1)}
                          disabled={addonQty === 0}
                          aria-label={`Remover ${addon.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#141210] text-[#F5F2EB] transition-colors hover:border-[#E5A01D]/60 disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <span className="w-6 text-center text-sm font-semibold text-[#F5F2EB] tabular-nums">
                          {addonQty}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleAddonChange(addon.id, 1)}
                          aria-label={`Adicionar ${addon.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#141210] text-[#E5A01D] transition-colors hover:border-[#E5A01D] hover:bg-[#E5A01D] hover:text-[#0A0908]"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Observações específicas do produto */}
          <div className="space-y-2">
            <label
              htmlFor="item-notes-input"
              className="block font-display text-xl font-bold tracking-wide text-[#F5F2EB] uppercase"
            >
              Observações
            </label>
            <textarea
              id="item-notes-input"
              rows={3}
              maxLength={240}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Campo opcional: informe se deseja retirar algum ingrediente ou alguma observação de preparo."
              className="w-full rounded-xl border border-white/10 bg-[#0A0908] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#A8A095]/60 focus:border-[#E5A01D] focus:outline-none"
            />
            <p className="text-right text-[11px] text-[#A8A095] tabular-nums">
              {notes.length}/240
            </p>
          </div>
        </div>

        {/* Rodapé Fixo com Quantidade e Confirmação */}
        <div className="border-t border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Seletor de Quantidade do Item */}
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#A8A095] uppercase">
                Quantidade
              </span>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#141210] p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Diminuir quantidade"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#F5F2EB] transition-colors hover:bg-[#1C1916] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-8 text-center font-display text-xl font-bold text-[#F5F2EB] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                  aria-label="Aumentar quantidade"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#E5A01D] transition-colors hover:bg-[#1C1916]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex min-h-[48px] flex-1 items-center justify-between gap-4 rounded-xl bg-[#E5A01D] px-5 py-3 text-sm font-bold tracking-wider text-[#0A0908] uppercase transition-all duration-200 hover:bg-[#f0b035] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D] sm:flex-initial sm:min-w-[240px]"
            >
              <span>
                {customizingTarget.mode === 'edit'
                  ? 'Salvar alterações'
                  : 'Adicionar ao pedido'}
              </span>
              <span className="font-display text-lg font-bold tabular-nums">
                {formatBRL(lineTotal)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
