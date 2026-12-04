import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_INFO, buildWhatsAppLink } from '../data/jotasData';
import { InstagramAccess, WhatsAppButton } from './SocialButtons';

gsap.registerPlugin(ScrollTrigger);

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [photoError, setPhotoError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        });

        tl.from('[data-cta-photo]', {
          scale: 1.06,
          opacity: 0,
          duration: 1.0,
          clearProps: 'transform,opacity',
        })
          .from(
            '[data-cta-text]',
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            '-=0.72'
          )
          .from(
            '[data-cta-button]',
            {
              y: 14,
              scale: 0.97,
              opacity: 0,
              duration: 0.6,
              clearProps: 'transform,opacity',
            },
            '-=0.38'
          );

        if (parallaxRef.current && window.innerWidth >= 1024) {
          gsap.fromTo(
            parallaxRef.current,
            { yPercent: -2.5 },
            {
              yPercent: 3.5,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom bottom',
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

  const whatsappHref = buildWhatsAppLink();

  return (
    <section
      id="pedido-final"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0A0908] text-[#F5F2EB]"
    >
      {/* Brilho ambiente quente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] h-[460px] w-[460px] rounded-full bg-[#E5A01D]/[0.07] blur-[150px]"
      />

      <div className="relative mx-auto flex max-w-[1440px] flex-col lg:grid lg:min-h-[640px] lg:grid-cols-12 lg:items-stretch">
        {/* Palco Fotográfico Protagonista (Topo no mobile, Esquerda no desktop) */}
        <div className="relative h-[40svh] min-h-[270px] max-h-[390px] w-full overflow-hidden bg-[#141210] lg:col-span-6 lg:h-auto lg:min-h-[640px] lg:max-h-none lg:bg-transparent xl:col-span-7">
          <div
            ref={parallaxRef}
            className="relative h-full w-full lg:absolute lg:inset-x-0 lg:-top-[3%] lg:h-[106%]"
          >
            {!photoError ? (
              <img
                data-cta-photo
                src="/assets/aistudio/unnamed__4__1431837b.webp"
                alt="Hambúrguer artesanal JOTA'S Burger com queijo derretido, bacon crocante, cebola roxa e alface"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover object-[55%_60%]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#141210] text-sm text-[#A8A095]">
                JOTA&apos;S Burger
              </div>
            )}
          </div>

          {/* Máscaras graduais para fundir a foto ao fundo #0A0908 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0A0908]/85 via-[#0A0908]/30 to-transparent lg:h-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/75 to-transparent lg:h-40 lg:via-[#0A0908]/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-48 bg-gradient-to-l from-[#0A0908] via-[#0A0908]/65 to-transparent lg:block xl:w-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#0A0908]/80 via-[#0A0908]/25 to-transparent lg:block"
          />
        </div>

        {/* Coluna de Conversão Final */}
        <div className="relative z-20 -mt-10 flex flex-col justify-center px-5 pb-14 sm:px-8 lg:col-span-6 lg:mt-0 lg:py-20 lg:pr-12 lg:pl-10 xl:col-span-5 xl:pr-16">
          <div data-cta-text className="mb-6">
            {!logoError ? (
              <img
                src={BRAND_INFO.officialLogo}
                alt="JOTA'S Burguer — Gourmet Experience"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-16 w-auto object-contain sm:h-20"
              />
            ) : (
              <span className="font-display text-3xl font-bold tracking-tight text-[#F5F2EB]">
                {BRAND_INFO.name}
              </span>
            )}
          </div>

          <p
            data-cta-text
            className="text-xs font-semibold tracking-[0.26em] text-[#E5A01D] uppercase"
          >
            Peça pelo WhatsApp
          </p>

          <h2
            data-cta-text
            className="font-display mt-3 text-[clamp(2.85rem,11vw,4.75rem)] leading-[0.88] font-bold tracking-tight text-[#F5F2EB] uppercase text-balance lg:text-[clamp(3.5rem,5vw,5.25rem)]"
          >
            Seu próximo favorito está aqui.
          </h2>

          <p
            data-cta-text
            className="mt-4 max-w-[38ch] text-base leading-relaxed text-[#F5F2EB]/90 sm:text-lg"
          >
            Agora só falta escolher o seu.
          </p>

          <div data-cta-button className="mt-7">
            <WhatsAppButton
              href={whatsappHref}
              size="md"
              ariaLabel="Pedir pelo WhatsApp"
            />
          </div>

          <p
            data-cta-text
            className="mt-5 text-sm text-[#A8A095]"
          >
            A JOTA&apos;S Burger espera seu pedido.
          </p>
        </div>
      </div>

      {/* Assinatura final discreta e acesso ao Instagram */}
      <footer className="border-t border-white/[0.08] bg-[#0A0908] px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-xs font-medium tracking-[0.22em] text-[#E5A01D] uppercase">
            {BRAND_INFO.slogan}
          </p>

          <InstagramAccess />

          <p className="text-xs text-[#A8A095]">
            Desenvolvido por Mídia Global Digital
          </p>
        </div>
      </footer>
    </section>
  );
}
