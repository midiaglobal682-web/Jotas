import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../data/jotasData';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const MENU_TABS = [
  { id: 'cat-gourmet', label: 'Gourmet 180g' },
  { id: 'cat-hotdog', label: 'Hot-Dog' },
  { id: 'cat-industrializados', label: 'Industrializados' },
  { id: 'cat-frango-calabresa', label: 'Frango & Calabresa' },
  { id: 'cat-porcoes', label: 'Porções' },
  { id: 'cat-adicionais-bebidas', label: 'Adicionais & Bebidas' },
] as const;

type MenuTabId = (typeof MENU_TABS)[number]['id'];

function getItemsByCategory(category: MenuItem['category']): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.category === category);
}

interface MenuRowProps {
  item: MenuItem;
  compact?: boolean;
}

function MenuEditorialRow({ item, compact = false }: MenuRowProps) {
  const { openCustomizeNew, getProductQuantityInCart } = useCart();
  const orderLabel = item.subtitle
    ? `${item.name} — ${item.subtitle}`
    : item.name;
  const qtyInCart = getProductQuantityInCart(item.id);

  return (
    <button
      type="button"
      data-menu-row
      onClick={() => openCustomizeNew(item)}
      aria-label={`Personalizar e adicionar ${orderLabel} por ${item.priceFormatted} ao pedido`}
      className={`group block w-full border-b border-white/[0.08] text-left transition-all duration-200 hover:border-[#E5A01D]/50 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] ${
        compact ? 'py-3.5' : 'py-5'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h4 className="font-display inline-flex flex-wrap items-baseline gap-x-2.5 text-[22px] leading-snug font-bold tracking-wide text-[#F5F2EB] uppercase transition-colors duration-200 group-hover:text-[#E5A01D] sm:text-2xl">
            <span>{item.name}</span>
            {item.subtitle && (
              <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#A8A095] uppercase">
                {item.subtitle}
              </span>
            )}
          </h4>
          {qtyInCart > 0 && (
            <p className="mt-0.5 text-xs font-semibold text-[#E5A01D] tabular-nums">
              {qtyInCart} {qtyInCart === 1 ? 'unidade' : 'unidades'} no pedido
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-display text-xl font-bold tracking-wide text-[#E5A01D] tabular-nums sm:text-2xl">
            {item.priceFormatted}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141210] text-[#F5F2EB] transition-all duration-200 group-hover:border-[#E5A01D] group-hover:bg-[#E5A01D] group-hover:text-[#0A0908]"
          >
            <Plus className="h-4 w-4" />
          </span>
        </div>
      </div>

      {item.ingredients && (
        <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-[#A8A095] sm:text-[15px]">
          {item.ingredients}
        </p>
      )}
    </button>
  );
}

interface PhotoDishSpotlightProps {
  item: MenuItem;
  imageClassName?: string;
}

function PhotoDishSpotlight({
  item,
  imageClassName = 'object-center',
}: PhotoDishSpotlightProps) {
  const { openCustomizeNew, getProductQuantityInCart } = useCart();
  const [imgError, setImgError] = useState(false);
  const orderLabel = item.subtitle ? `${item.name} — ${item.subtitle}` : item.name;
  const qtyInCart = getProductQuantityInCart(item.id);

  return (
    <button
      type="button"
      data-menu-card
      onClick={() => openCustomizeNew(item)}
      aria-label={`Personalizar e adicionar ${orderLabel} por ${item.priceFormatted} ao pedido`}
      className="group block w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#141210] text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#E5A01D]/45 active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0908]">
        {item.photo && !imgError ? (
          <img
            data-menu-photo
            src={item.photo}
            alt={item.photoAlt ?? item.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imageClassName}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#141210] text-sm text-[#A8A095]">
            {item.name}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141210] via-[#141210]/45 to-transparent"
        />
      </div>

      <div className="space-y-2.5 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <h4 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase transition-colors duration-200 group-hover:text-[#E5A01D] sm:text-[28px]">
              {item.name}
            </h4>
            {item.subtitle && (
              <span className="text-xs font-medium tracking-[0.14em] text-[#A8A095] uppercase">
                {item.subtitle}
              </span>
            )}
          </div>
          <span className="font-display text-2xl font-bold text-[#E5A01D] tabular-nums shrink-0 sm:text-[28px]">
            {item.priceFormatted}
          </span>
        </div>

        {item.ingredients && (
          <p className="text-sm leading-relaxed text-[#A8A095] sm:text-[15px]">
            {item.ingredients}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#E5A01D] px-4 py-2 text-xs font-bold tracking-wider text-[#0A0908] uppercase transition-colors duration-200 group-hover:bg-[#f0b035]">
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Adicionar ao pedido</span>
          </span>

          {qtyInCart > 0 && (
            <span className="text-xs font-semibold text-[#E5A01D] tabular-nums">
              {qtyInCart} {qtyInCart === 1 ? 'unidade' : 'unidades'} no pedido
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<MenuTabId>('cat-gourmet');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-menu-reveal]').forEach((block) => {
          gsap.from(block, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 92%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-menu-list]').forEach((list) => {
          const rows = list.querySelectorAll('[data-menu-row]');
          if (rows.length > 0) {
            gsap.from(rows, {
              y: 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: list,
                start: 'top 92%',
                once: true,
              },
            });
          }
        });

        const cards = gsap.utils.toArray<HTMLElement>('[data-menu-card]');
        if (cards.length > 0) {
          cards.forEach((card, idx) => {
            gsap.from(card, {
              y: 24,
              opacity: 0,
              duration: 0.75,
              delay: (idx % 2) * 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true,
              },
            });

            const img = card.querySelector('[data-menu-photo]');
            if (img) {
              gsap.from(img, {
                scale: 1.06,
                duration: 1.0,
                ease: 'power2.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  once: true,
                },
              });
            }
          });
        }
      }, section);

      return () => ctx.revert();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveTab(visible[0].target.id as MenuTabId);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    MENU_TABS.forEach((tab) => {
      const el = document.getElementById(tab.id);
      if (el) observer.observe(el);
    });

    return () => {
      mm.revert();
      observer.disconnect();
    };
  }, []);

  const handleSelectCategory = (id: MenuTabId) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const gourmetTradicionais = getItemsByCategory('gourmet-tradicionais');
  const gourmetAssinaturas = getItemsByCategory('gourmet-assinaturas');
  const gourmetEspeciais = getItemsByCategory('gourmet-especiais');
  const hotDogs = getItemsByCategory('hot-dog');
  const industrializados = getItemsByCategory('industrializados');
  const frango = getItemsByCategory('frango');
  const calabresa = getItemsByCategory('calabresa');
  const porcoes = getItemsByCategory('porcoes');
  const adicionais = getItemsByCategory('adicionais');
  const bebidas = getItemsByCategory('bebidas');

  const newYork = gourmetAssinaturas.find((i) => i.id === 'new-york');
  const otherAssinaturas = gourmetAssinaturas.filter((i) => i.id !== 'new-york');

  return (
    <section
      id="cardapio"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-[#0A0908] py-16 text-[#F5F2EB] sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Abertura Editorial da Seção */}
        <div
          data-menu-reveal
          className="flex flex-col gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.26em] text-[#E5A01D] uppercase">
              Cardápio Oficial <span aria-hidden="true" className="mx-1.5">·</span> JOTA&apos;S
              Burguer
            </p>
            <h2 className="font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.9] font-bold tracking-tight uppercase text-balance">
              Sabores da casa
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A095] sm:text-base">
            Escolha os itens do cardápio para personalizar adicionais, observações e montar
            seu pedido completo para o WhatsApp.
          </p>
        </div>

        {/* Navegação por Categorias (Sticky no Desktop, Rolagem Limpa no Mobile) */}
        <nav
          aria-label="Categorias do cardápio"
          className="mt-8 border-b border-white/[0.08] bg-[#0A0908]/95 py-3 backdrop-blur-md lg:sticky lg:top-[101px] lg:z-30"
        >
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {MENU_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D] sm:text-sm ${
                    isActive
                      ? 'bg-[#E5A01D] text-[#0A0908]'
                      : 'bg-[#141210] text-[#A8A095] hover:bg-[#1C1916] hover:text-[#F5F2EB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* BLOCO 1 — GOURMET 180g */}
        <div
          id="cat-gourmet"
          className="scroll-mt-32 space-y-14 pt-12 lg:scroll-mt-44 lg:space-y-16 lg:pt-16"
        >
          <div data-menu-reveal className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#E5A01D] uppercase">
              Linha Principal
            </p>
            <h3 className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
              Gourmet — 180g
            </h3>
          </div>

          {/* Assinaturas da Casa + Destaque Fotográfico Real (New York) */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              {newYork && (
                <PhotoDishSpotlight
                  item={newYork}
                  imageClassName="object-[50%_68%]"
                />
              )}
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <div
                data-menu-reveal
                className="mb-3 border-b border-[#E5A01D]/40 pb-3"
              >
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Assinaturas da Casa
                </h4>
              </div>
              <div data-menu-list>
                {otherAssinaturas.map((item) => (
                  <MenuEditorialRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Tradicionais & Especiais (2 Colunas Editoriais) */}
          <div className="grid gap-12 border-t border-white/[0.08] pt-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div
                data-menu-reveal
                className="mb-3 border-b border-[#E5A01D]/40 pb-3"
              >
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Tradicionais
                </h4>
              </div>
              <div data-menu-list>
                {gourmetTradicionais.map((item) => (
                  <MenuEditorialRow key={item.id} item={item} />
                ))}
              </div>
            </div>

            <div>
              <div
                data-menu-reveal
                className="mb-3 border-b border-[#E5A01D]/40 pb-3"
              >
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Especiais
                </h4>
              </div>
              <div data-menu-list>
                {gourmetEspeciais.map((item) => (
                  <MenuEditorialRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BLOCO 2 — HOT-DOG & INDUSTRIALIZADOS */}
        <div className="mt-16 grid gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:grid-cols-2 lg:gap-16 lg:pt-16">
          <div id="cat-hotdog" className="scroll-mt-32 lg:scroll-mt-44">
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Hot-Dog
              </h3>
            </div>
            <div data-menu-list>
              {hotDogs.map((item) => (
                <MenuEditorialRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div id="cat-industrializados" className="scroll-mt-32 lg:scroll-mt-44">
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Industrializados
              </h3>
            </div>
            <div data-menu-list>
              {industrializados.map((item) => (
                <MenuEditorialRow key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* BLOCO 3 — FRANGO & CALABRESA */}
        <div
          id="cat-frango-calabresa"
          className="mt-16 grid scroll-mt-32 gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16 lg:pt-16"
        >
          <div>
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Frango
              </h3>
            </div>
            <div data-menu-list>
              {frango.map((item) => (
                <MenuEditorialRow key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div>
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Calabresa
              </h3>
            </div>
            <div data-menu-list>
              {calabresa.map((item) => (
                <MenuEditorialRow key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* BLOCO 4 — PORÇÕES (COM FOTOGRAFIAS REAIS) */}
        <div
          id="cat-porcoes"
          className="mt-16 scroll-mt-32 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:pt-16"
        >
          <div data-menu-reveal className="mb-8 space-y-2">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#E5A01D] uppercase">
              Para Compartilhar
            </p>
            <h3 className="font-display text-3xl font-bold tracking-tight uppercase sm:text-4xl">
              Porções
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {porcoes.map((item) => (
              <PhotoDishSpotlight
                key={item.id}
                item={item}
                imageClassName="object-center"
              />
            ))}
          </div>
        </div>

        {/* BLOCO 5 — ADICIONAIS & BEBIDAS */}
        <div
          id="cat-adicionais-bebidas"
          className="mt-16 grid scroll-mt-32 gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16 lg:pt-16"
        >
          {/* Adicionais disponíveis como itens independentes ou dentro da personalização */}
          <div>
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Adicionais
              </h3>
              <p className="mt-1 text-xs text-[#A8A095]">
                Adicione separadamente ao pedido ou escolha na personalização do seu lanche
              </p>
            </div>
            <div data-menu-list>
              {adicionais.map((item) => (
                <MenuEditorialRow key={item.id} item={item} compact />
              ))}
            </div>
          </div>

          {/* Bebidas */}
          <div>
            <div
              data-menu-reveal
              className="mb-3 border-b border-[#E5A01D]/40 pb-3"
            >
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Bebidas
              </h3>
            </div>
            <div data-menu-list>
              {bebidas.map((item) => (
                <MenuEditorialRow key={item.id} item={item} compact />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
