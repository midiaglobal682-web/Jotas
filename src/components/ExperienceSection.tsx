import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_INFO } from '../data/jotasData';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableParallaxRef = useRef<HTMLDivElement>(null);
  const [tableErr, setTableErr] = useState(false);
  const [salonErr, setSalonErr] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-exp-text]', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-exp-text-group]',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('[data-exp-figure]').forEach((fig) => {
          gsap.from(fig, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: fig,
              start: 'top 90%',
              once: true,
            },
          });

          const img = fig.querySelector('[data-exp-photo]');
          if (img) {
            gsap.from(img, {
              scale: 1.06,
              duration: 1.0,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: fig,
                start: 'top 90%',
                once: true,
              },
            });
          }
        });

        if (tableParallaxRef.current && window.innerWidth >= 1024) {
          gsap.fromTo(
            tableParallaxRef.current,
            { yPercent: -2.5 },
            {
              yPercent: 3.5,
              ease: 'none',
              scrollTrigger: {
                trigger: tableParallaxRef.current,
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

  return (
    <section
      id="experiencia"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#141210] py-16 text-[#F5F2EB] sm:py-24 lg:py-32"
    >
      {/* Brilho ambiente sutil para continuidade cromática */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] bottom-10 h-[440px] w-[440px] rounded-full bg-[#E5A01D]/[0.04] blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-10">
          {/* Texto e Identidade (1º no mobile; Direita superior no desktop) */}
          <div
            data-exp-text-group
            className="space-y-5 pt-1 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pl-4"
          >
            <p
              data-exp-text
              className="text-xs font-medium tracking-[0.26em] text-[#E5A01D] uppercase"
            >
              Identidade e Ambiente
            </p>

            <h2
              data-exp-text
              className="font-display text-[clamp(3rem,6.5vw,5.25rem)] leading-[0.88] font-bold tracking-tight text-[#F5F2EB] uppercase"
            >
              A JOTA&apos;S
            </h2>

            <p
              data-exp-text
              className="font-display max-w-xl text-[clamp(1.65rem,2.7vw,2.5rem)] leading-[1.08] font-semibold tracking-wide text-[#F5F2EB]/95 uppercase text-balance"
            >
              Mais que escolher um lanche, é aproveitar o momento.
            </p>

            <p
              data-exp-text
              className="max-w-[44ch] text-sm leading-relaxed text-[#A8A095] sm:text-base"
            >
              Conheça um pouco do universo {BRAND_INFO.name}.
            </p>

            <div
              data-exp-text
              className="flex flex-wrap items-center gap-3 pt-2 text-xs font-medium tracking-[0.2em] text-[#A8A095] uppercase"
            >
              <span aria-hidden="true" className="h-px w-8 bg-[#E5A01D]" />
              <span className="text-[#E5A01D]">{BRAND_INFO.slogan}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.instagram}</span>
            </div>
          </div>

          {/* Fotografia Principal — Mesa Completa (2º no mobile; Esquerda cheia no desktop) */}
          <figure
            data-exp-figure
            className="group flex flex-col space-y-3 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:row-span-2"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#0A0908] lg:aspect-auto lg:min-h-[620px] lg:flex-1">
              <div
                ref={tableParallaxRef}
                className="relative h-full w-full lg:absolute lg:inset-x-0 lg:-top-[3%] lg:h-[106%]"
              >
                {!tableErr ? (
                  <img
                    data-exp-photo
                    src="/assets/aistudio/unnamed__5__9cbf4747.webp"
                    alt="Mesa da JOTA'S Burger com dois hambúrgueres artesanais, anéis de cebola, maionese da casa e bebidas"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setTableErr(true)}
                    className="h-full w-full object-cover object-[50%_88%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0A0908] text-sm text-[#A8A095]">
                    Mesa JOTA&apos;S Burger
                  </div>
                )}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#141210]/55 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141210]/75 to-transparent"
              />
            </div>

            <figcaption className="flex items-center justify-between gap-4 text-xs text-[#A8A095]">
              <span>Na mesa da JOTA&apos;S — hambúrgueres, porções e bebidas</span>
              <span className="text-[#E5A01D]/90 shrink-0">{BRAND_INFO.instagram}</span>
            </figcaption>
          </figure>

          {/* Fotografia Complementar — Salão e Serviço (3º no mobile; Direita inferior no desktop) */}
          <figure
            data-exp-figure
            className="group space-y-3 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:self-end lg:pl-4"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0A0908]">
              {!salonErr ? (
                <img
                  data-exp-photo
                  src="/assets/aistudio/unnamed__2__6225f932.webp"
                  alt="Mesa preparada no salão da JOTA'S Burger com porção, molho cheddar, embalagem e área de atendimento ao fundo"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setSalonErr(true)}
                  className="h-full w-full object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0A0908] text-sm text-[#A8A095]">
                  Ambiente JOTA&apos;S Burger
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141210]/70 to-transparent"
              />
            </div>

            <figcaption className="flex items-center justify-between gap-4 text-xs text-[#A8A095]">
              <span>Salão e atendimento presencial</span>
              <span className="text-[#E5A01D]/90 shrink-0">{BRAND_INFO.address.neighborhood}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
