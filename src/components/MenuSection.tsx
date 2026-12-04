import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  buildProductWhatsAppLink,
  MENU_ITEMS,
  type MenuItem,
} from '../data/jotasData';
import { WhatsAppIcon } from './SocialButtons';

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
  categoryContext?: string;
  compact?: boolean;
}

function MenuEditorialRow({ item, categoryContext, compact = false }: MenuRowProps) {
  const orderLabel = item.subtitle
    ? `${item.name} — ${item.subtitle}`
    : item.name;
  const fullContext = categoryContext ? `${orderLabel} (${categoryContext})` : orderLabel;

  return (
    <a
      href={buildProductWhatsAppLink(fullContext)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pedir ${orderLabel} pelo WhatsApp por ${item.priceFormatted}`}
      className={`group block border-b border-white/[0.08] transition-colors duration-200 hover:border-[#E5A01D]/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] ${
        compact ? 'py-3.5' : 'py-5'
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <div className="min-w-0">
          <h4 className="font-display inline-flex flex-wrap items-baseline gap-x-2.5 text-[22px] leading-snug font-bold tracking-wide text-[#F5F2EB] uppercase transition-colors duration-200 group-hover:text-[#E5A01D] sm:text-2xl">
            <span>{item.name}</span>
            {item.subtitle && (
              <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#A8A095] uppercase">
                {item.subtitle}
              </span>
            )}
          </h4>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-display text-xl font-bold tracking-wide text-[#E5A01D] tabular-nums sm:text-2xl">
            {item.priceFormatted}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-[#A8A095] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5A01D]"
            aria-hidden="true"
          />
        </div>
      </div>

      {item.ingredients && (
        <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-[#A8A095] sm:text-[15px]">
          {item.ingredients}
        </p>
      )}
    </a>
  );
}

interface PhotoDishSpotlightProps {
  item: MenuItem;
  categoryContext: string;
  imageClassName?: string;
}

function PhotoDishSpotlight({
  item,
  categoryContext,
  imageClassName = 'object-center',
}: PhotoDishSpotlightProps) {
  const [imgError, setImgError] = useState(false);
  const orderLabel = item.subtitle ? `${item.name} — ${item.subtitle}` : item.name;

  return (
    <a
      href={buildProductWhatsAppLink(`${orderLabel} (${categoryContext})`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pedir ${orderLabel} pelo WhatsApp por ${item.priceFormatted}`}
      className="group block overflow-hidden rounded-xl border border-white/[0.08] bg-[#141210] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E5A01D]/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0908]">
        {item.photo && !imgError ? (
          <img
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

        <div className="pt-2">
          <span className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all duration-200 group-hover:bg-[#20bd5a]">
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </span>
        </div>
      </div>
    </a>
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
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 92%',
              once: true,
            },
          });
        });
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
            Toque em qualquer item do cardápio para iniciar seu pedido diretamente pelo WhatsApp
            com o sabor escolhido.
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
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D] sm:text-sm ${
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
          <div data-menu-reveal className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              {newYork && (
                <PhotoDishSpotlight
                  item={newYork}
                  categoryContext="Gourmet 180g · Assinaturas da Casa"
                  imageClassName="object-[50%_68%]"
                />
              )}
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Assinaturas da Casa
                </h4>
              </div>
              <div>
                {otherAssinaturas.map((item) => (
                  <MenuEditorialRow
                    key={item.id}
                    item={item}
                    categoryContext="Gourmet 180g · Assinaturas da Casa"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Tradicionais & Especiais (2 Colunas Editoriais) */}
          <div
            data-menu-reveal
            className="grid gap-12 border-t border-white/[0.08] pt-12 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Tradicionais
                </h4>
              </div>
              <div>
                {gourmetTradicionais.map((item) => (
                  <MenuEditorialRow
                    key={item.id}
                    item={item}
                    categoryContext="Gourmet 180g · Tradicionais"
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
                <h4 className="font-display text-2xl font-bold tracking-wider text-[#E5A01D] uppercase">
                  Especiais
                </h4>
              </div>
              <div>
                {gourmetEspeciais.map((item) => (
                  <MenuEditorialRow
                    key={item.id}
                    item={item}
                    categoryContext="Gourmet 180g · Especiais"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* BLOCO 2 — HOT-DOG & INDUSTRIALIZADOS */}
        <div
          data-menu-reveal
          className="mt-16 grid gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:grid-cols-2 lg:gap-16 lg:pt-16"
        >
          <div id="cat-hotdog" className="scroll-mt-32 lg:scroll-mt-44">
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Hot-Dog
              </h3>
            </div>
            <div>
              {hotDogs.map((item) => (
                <MenuEditorialRow key={item.id} item={item} categoryContext="Hot-Dog" />
              ))}
            </div>
          </div>

          <div id="cat-industrializados" className="scroll-mt-32 lg:scroll-mt-44">
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Industrializados
              </h3>
            </div>
            <div>
              {industrializados.map((item) => (
                <MenuEditorialRow
                  key={item.id}
                  item={item}
                  categoryContext="Industrializados"
                />
              ))}
            </div>
          </div>
        </div>

        {/* BLOCO 3 — FRANGO & CALABRESA */}
        <div
          id="cat-frango-calabresa"
          data-menu-reveal
          className="mt-16 grid scroll-mt-32 gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16 lg:pt-16"
        >
          <div>
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Frango
              </h3>
            </div>
            <div>
              {frango.map((item) => (
                <MenuEditorialRow key={item.id} item={item} categoryContext="Frango" />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Calabresa
              </h3>
            </div>
            <div>
              {calabresa.map((item) => (
                <MenuEditorialRow key={item.id} item={item} categoryContext="Calabresa" />
              ))}
            </div>
          </div>
        </div>

        {/* BLOCO 4 — PORÇÕES (COM FOTOGRAFIAS REAIS) */}
        <div
          id="cat-porcoes"
          data-menu-reveal
          className="mt-16 scroll-mt-32 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:pt-16"
        >
          <div className="mb-8 space-y-2">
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
                categoryContext="Porções"
                imageClassName="object-center"
              />
            ))}
          </div>
        </div>

        {/* BLOCO 5 — ADICIONAIS & BEBIDAS */}
        <div
          id="cat-adicionais-bebidas"
          data-menu-reveal
          className="mt-16 grid scroll-mt-32 gap-12 border-t border-white/[0.08] pt-14 lg:mt-20 lg:scroll-mt-44 lg:grid-cols-2 lg:gap-16 lg:pt-16"
        >
          {/* Adicionais */}
          <div>
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Adicionais
              </h3>
            </div>
            <div>
              {adicionais.map((item) => (
                <div
                  key={item.id}
                  className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] py-3.5"
                >
                  <span className="text-sm font-medium text-[#F5F2EB] sm:text-base">
                    {item.name}
                  </span>
                  <span className="font-display text-xl font-bold text-[#E5A01D] tabular-nums shrink-0">
                    {item.priceFormatted}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bebidas */}
          <div>
            <div className="mb-3 border-b border-[#E5A01D]/40 pb-3">
              <h3 className="font-display text-3xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                Bebidas
              </h3>
            </div>
            <div>
              {bebidas.map((item) => (
                <MenuEditorialRow
                  key={item.id}
                  item={item}
                  categoryContext="Bebidas"
                  compact
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
