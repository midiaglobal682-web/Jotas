import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HighlightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxBurgerRef = useRef<HTMLDivElement>(null);

  const [burgerErr, setBurgerErr] = useState(false);
  const [friesErr, setFriesErr] = useState(false);
  const [onionErr, setOnionErr] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-hl-reveal]').forEach((el, idx) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            delay: idx === 0 ? 0 : 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-hl-photo]').forEach((img) => {
          gsap.from(img, {
            scale: 1.06,
            opacity: 0,
            duration: 1.0,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: img,
              start: 'top 90%',
              once: true,
            },
          });
        });

        if (parallaxBurgerRef.current && window.innerWidth >= 1024) {
          gsap.fromTo(
            parallaxBurgerRef.current,
            { yPercent: -3 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: parallaxBurgerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleExploreMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('cardapio');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="destaques"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0908] py-16 text-[#F5F2EB] sm:py-20 lg:py-28"
    >
      {/* Brilho ambiente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-[-10%] h-[480px] w-[480px] rounded-full bg-[#E5A01D]/[0.05] blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Abertura da seção */}
        <div
          data-hl-reveal
          className="flex flex-col gap-5 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.26em] text-[#E5A01D] uppercase">
              Destaques <span aria-hidden="true" className="mx-1.5">·</span> Desejo à Primeira Vista
            </p>
            <h2 className="font-display max-w-2xl text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.9] font-bold tracking-tight uppercase text-balance">
              O difícil vai ser escolher só um.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A8A095] sm:text-base">
            Sabores que chamam a atenção antes mesmo da primeira mordida.
          </p>
        </div>

        {/* Grade Editorial Assimétrica: Protagonismo Burger + Porções */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Destaque Principal — Hambúrguer */}
          <div
            data-hl-reveal
            className="flex flex-col lg:col-span-7"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#141210] sm:aspect-[5/5] lg:aspect-auto lg:min-h-[640px] lg:flex-1">
              <div
                ref={parallaxBurgerRef}
                className="relative h-full w-full lg:absolute lg:inset-x-0 lg:-top-[4%] lg:h-[108%]"
              >
                {!burgerErr ? (
                  <img
                    data-hl-photo
                    src="/assets/aistudio/unnamed__4__1431837b.webp"
                    alt="Hambúrguer artesanal suculento com queijo derretido, bacon dourado, cebola roxa e alface"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setBurgerErr(true)}
                    className="h-full w-full object-cover object-[55%_60%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141210] text-sm text-[#A8A095]">
                    JOTA&apos;S Burger — Hambúrguer artesanal
                  </div>
                )}
              </div>

              {/* Sobreposições graduais para profundidade e contraste */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0908]/80 via-[#0A0908]/25 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/75 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10">
                <p className="text-xs font-semibold tracking-[0.26em] text-[#E5A01D] uppercase">
                  Hambúrgueres
                </p>
                <h3 className="font-display mt-2 max-w-lg text-3xl leading-[0.95] font-bold tracking-tight text-[#F5F2EB] uppercase sm:text-4xl lg:text-5xl">
                  Camadas generosas e presença de verdade.
                </h3>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#F5F2EB]/80 sm:text-base">
                  Carne suculenta, queijo derretido, bacon dourado, cebola roxa e alface crocante.
                </p>
              </div>
            </div>
          </div>

          {/* Destaque Secundário — Porções (Batata + Anéis de Cebola) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            {/* Batata com molho especial e bacon crocante (protagonista entre porções) */}
            <div data-hl-reveal className="group space-y-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#141210]">
                {!friesErr ? (
                  <img
                    data-hl-photo
                    src="/assets/aistudio/unnamed__3__bffbbb97.webp"
                    alt="Porção de batata frita no cestinho com molho especial e bacon crocante"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setFriesErr(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141210] text-sm text-[#A8A095]">
                    Batata com molho especial e bacon crocante
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0908]/90 via-[#0A0908]/35 to-transparent"
                />
              </div>

              <div className="space-y-1.5 px-1">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#E5A01D] uppercase">
                  Porções
                </p>
                <h3 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-3xl">
                  Batata com molho especial e bacon crocante
                </h3>
                <p className="text-sm leading-relaxed text-[#A8A095]">
                  Cestinho farto para dividir na mesa ou acompanhar o seu hambúrguer.
                </p>
              </div>
            </div>

            {/* Anéis de Cebola */}
            <div
              data-hl-reveal
              className="group grid items-center gap-5 border-t border-white/[0.08] pt-8 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#141210] sm:col-span-6">
                {!onionErr ? (
                  <img
                    data-hl-photo
                    src="/assets/anel-de-cebola-recorte.webp"
                    alt="Porção de anéis de cebola empanados dourados no cestinho"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setOnionErr(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#141210] text-sm text-[#A8A095]">
                    Anéis de cebola
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0908]/75 to-transparent"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-6">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#E5A01D] uppercase">
                  Acompanhamento
                </p>
                <h3 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                  Anéis de cebola
                </h3>
                <p className="text-sm leading-relaxed text-[#A8A095]">
                  Empanados, crocantes e servidos com maionese da casa.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Encerramento da Seção */}
        <div
          data-hl-reveal
          className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-center lg:mt-16"
        >
          <p className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB] uppercase sm:text-4xl">
            Já escolheu o seu?
          </p>

          <a
            href="#cardapio"
            onClick={handleExploreMenu}
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5A01D] bg-transparent px-7 py-3.5 text-sm font-bold tracking-wider text-[#E5A01D] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5A01D] hover:text-[#0A0908] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] sm:w-auto"
          >
            <span>Explorar cardápio</span>
            <ArrowUp
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
