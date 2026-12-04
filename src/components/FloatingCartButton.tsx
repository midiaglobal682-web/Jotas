import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatBRL } from '../utils/orderCalculations';

export function FloatingCartButton() {
  const {
    itemCount,
    subtotal,
    isDrawerOpen,
    customizingTarget,
    lastAddedFeedback,
    openCart,
  } = useCart();

  const buttonRef = useRef<HTMLButtonElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!lastAddedFeedback) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.94 },
        { scale: 1, duration: 0.35, ease: 'back.out(2.2)', clearProps: 'transform' }
      );
    }
    if (badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 1.35 },
        { scale: 1, duration: 0.35, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }, [lastAddedFeedback]);

  if (isDrawerOpen || customizingTarget) {
    return null;
  }

  const hasItems = itemCount > 0;

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      {/* Feedback discreto ao adicionar item */}
      {lastAddedFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none rounded-lg border border-[#E5A01D]/40 bg-[#141210]/95 px-3.5 py-2 text-xs font-medium text-[#F5F2EB] shadow-xl backdrop-blur-md"
        >
          <span className="font-semibold text-[#E5A01D] tabular-nums">
            +{lastAddedFeedback.quantity}
          </span>{' '}
          {lastAddedFeedback.itemName} adicionado ao pedido
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => openCart('cart')}
        aria-label={
          hasItems
            ? `Abrir pedido com ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}, subtotal ${formatBRL(subtotal)}`
            : 'Abrir carrinho de pedidos'
        }
        className={`group inline-flex min-h-[48px] items-center gap-3 rounded-xl px-4 py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] ${
          hasItems
            ? 'border border-[#E5A01D] bg-[#E5A01D] text-[#0A0908] hover:bg-[#f0b035]'
            : 'border border-white/15 bg-[#141210]/95 text-[#F5F2EB] backdrop-blur-md hover:border-[#E5A01D]/60 hover:text-[#E5A01D]'
        }`}
      >
        <div className="relative flex items-center justify-center">
          <ShoppingBag className="h-5 w-5 shrink-0" aria-hidden="true" />
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-xs font-bold tracking-wider uppercase sm:text-sm">
            {hasItems ? 'Ver pedido' : 'Pedido'}
          </span>

          <span
            ref={badgeRef}
            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-display text-sm font-bold tabular-nums ${
              hasItems
                ? 'bg-[#0A0908] text-[#E5A01D]'
                : 'bg-[#1C1916] text-[#A8A095]'
            }`}
          >
            {itemCount}
          </span>

          {hasItems && (
            <span className="hidden border-l border-[#0A0908]/20 pl-2 font-display text-base font-bold tabular-nums sm:inline">
              {formatBRL(subtotal)}
            </span>
          )}
        </div>
      </button>
    </div>
  );
}
