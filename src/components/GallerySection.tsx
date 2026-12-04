import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  gridClass: string;
  mobileAspectClass: string;
  imgClass: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-basket-burger',
    src: '/assets/aistudio/unnamed_d9cc178a.webp',
    alt: 'Hambúrguer artesanal servido no cestinho com pão dourado, queijo cheddar, picles, cebola roxa e alface',
    caption: 'Hambúrguer artesanal servido no cestinho',
    gridClass: 'lg:col-span-7 lg:h-[520px]',
    mobileAspectClass: 'aspect-[4/4]',
    imgClass: 'object-[50%_68%]',
  },
  {
    id: 'gal-hand-burger',
    src: '/assets/aistudio/unnamed__4__1431837b.webp',
    alt: 'Hambúrguer artesanal na embalagem com carne, queijo derretido, bacon, cebola roxa e alface',
    caption: 'Camadas de queijo derretido, bacon e carne suculenta',
    gridClass: 'lg:col-span-5 lg:h-[520px]',
    mobileAspectClass: 'aspect-[4/5]',
    imgClass: 'object-[55%_58%]',
  },
  {
    id: 'gal-fries-bacon',
    src: '/assets/aistudio/unnamed__3__bffbbb97.webp',
    alt: 'Porção de batata frita no cestinho com molho especial e bacon crocante',
    caption: 'Batata frita com molho e bacon crocante',
    gridClass: 'lg:col-span-5 lg:h-[380px]',
    mobileAspectClass: 'aspect-[4/3]',
    imgClass: 'object-center',
  },
  {
    id: 'gal-table-experience',
    src: '/assets/aistudio/unnamed__5__9cbf4747.webp',
    alt: 'Mesa com dois hambúrgueres artesanais, anéis de cebola, maionese da casa e bebidas',
    caption: 'Mesa completa com hambúrgueres e acompanhamentos',
    gridClass: 'lg:col-span-3 lg:h-[380px]',
    mobileAspectClass: 'aspect-[3/4]',
    imgClass: 'object-[50%_88%]',
  },
  {
    id: 'gal-salon-side',
    src: '/assets/aistudio/unnamed__2__6225f932.webp',
    alt: 'Porção servida com molho cheddar e visão das mesas do salão ao fundo',
    caption: 'Acompanhamento com cheddar e ambiente do salão',
    gridClass: 'lg:col-span-4 lg:h-[380px]',
    mobileAspectClass: 'aspect-[4/3]',
    imgClass: 'object-[50%_40%]',
  },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-gal-header]', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-gal-header]',
            start: 'top 90%',
            once: true,
          },
        });

        const cards = gsap.utils.toArray<HTMLElement>('[data-gal-card]');
        cards.forEach((card, idx) => {
          gsap.from(card, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            delay: (idx % 3) * 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          });

          const img = card.querySelector('[data-gal-photo]');
          if (img) {
            gsap.from(img, {
              scale: 1.05,
              duration: 0.95,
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
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      const modalImg = modalRef.current.querySelector('[data-modal-img]');
      if (modalImg) {
        gsap.fromTo(
          modalImg,
          { scale: 0.96, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0908] py-16 text-[#F5F2EB] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Abertura Editorial */}
        <div
          data-gal-header
          className="flex flex-col gap-5 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.26em] text-[#E5A01D] uppercase">
              Galeria Gastronômica
            </p>
            <h2 className="font-display max-w-2xl text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.9] font-bold tracking-tight uppercase text-balance">
              Um convite a experimentar.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A095] sm:text-base">
            Cada detalhe merece ser apreciado. Toque em qualquer fotografia para ampliar.
          </p>
        </div>

        {/* Composição Assimétrica */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          {GALLERY_PHOTOS.map((photo, index) => {
            const hasFailed = Boolean(failedIds[photo.id]);
            return (
              <button
                key={photo.id}
                type="button"
                data-gal-card
                aria-label={`Ampliar fotografia: ${photo.caption}`}
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setSelectedIndex(index);
                }}
                className={`group relative w-full overflow-hidden rounded-xl bg-[#141210] text-left transition-transform duration-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] ${photo.mobileAspectClass} lg:aspect-auto ${photo.gridClass}`}
              >
                {!hasFailed ? (
                  <img
                    data-gal-photo
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${photo.imgClass}`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141210] p-6 text-sm text-[#A8A095]">
                    {photo.caption}
                  </div>
                )}

                {/* Sobreposição discreta para profundidade e legibilidade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0908]/85 via-[#0A0908]/35 to-transparent transition-opacity duration-300"
                />

                {/* Ação discreta de ampliação */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <span className="text-xs font-medium text-[#F5F2EB]/90 opacity-90 transition-opacity duration-200 group-hover:opacity-100 sm:text-sm">
                    {photo.caption}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0A0908]/70 text-[#E5A01D] backdrop-blur-sm shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visualização em Tela Ampliada (Lightbox Acessível) */}
      {activePhoto && selectedIndex !== null && (
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografia ampliada: ${activePhoto.caption}`}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0908]/95 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Barra superior da visualização */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
          >
            <p className="text-xs font-medium tracking-wider text-[#A8A095] tabular-nums">
              {selectedIndex + 1} / {GALLERY_PHOTOS.length}
            </p>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeModal}
              aria-label="Fechar fotografia ampliada"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#141210] px-4 py-2 text-xs font-semibold tracking-wider text-[#F5F2EB] uppercase transition-all duration-200 hover:border-[#E5A01D] hover:text-[#E5A01D] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
            >
              <span>Fechar</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Imagem principal sem cortes */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto my-4 flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center"
          >
            <img
              data-modal-img
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
          </div>

          {/* Legenda e navegação manual */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4"
          >
            <p className="text-sm text-[#F5F2EB]/90">{activePhoto.caption}</p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Fotografia anterior"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#141210] text-[#F5F2EB] transition-all duration-200 hover:border-[#E5A01D] hover:text-[#E5A01D] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima fotografia"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#141210] text-[#F5F2EB] transition-all duration-200 hover:border-[#E5A01D] hover:text-[#E5A01D] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
