import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_INFO, buildWhatsAppLink } from '../data/jotasData';
import { WhatsAppButton } from './SocialButtons';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Fallback automático garantido pela imagem de poster caso o navegador bloqueie autoplay
        });
      }
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
        });

        tl.from('[data-hero-kicker]', {
          y: 14,
          opacity: 0,
          duration: 0.65,
          clearProps: 'transform,opacity',
        })
          .from(
            '[data-hero-title-line]',
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.85,
              stagger: 0.11,
              clearProps: 'transform,opacity',
            },
            '-=0.4'
          )
          .from(
            '[data-hero-complement]',
            {
              y: 18,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            '-=0.5'
          )
          .from(
            '[data-hero-copy]',
            {
              y: 16,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            '-=0.48'
          )
          .from(
            '[data-hero-signature]',
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              clearProps: 'transform,opacity',
            },
            '-=0.45'
          )
          .from(
            '[data-hero-cta]',
            {
              y: 14,
              scale: 0.97,
              opacity: 0,
              duration: 0.6,
              clearProps: 'transform,opacity',
            },
            '-=0.35'
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const whatsappHref = buildWhatsAppLink();

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0A0908] text-[#F5F2EB]"
    >
      {/* Plano de fundo em vídeo contínuo ocupando toda a área do Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0908]"
      >
        <video
          ref={videoRef}
          src={BRAND_INFO.heroVideo}
          poster={BRAND_INFO.heroVideoPoster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          className="h-full w-full object-cover object-[50%_35%] lg:object-center"
        />

        {/* Overlay escuro mobile: preserva o hambúrguer no terço superior e garante contraste na base */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0A0908]/75 to-transparent lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/80 via-[46%] to-transparent lg:hidden" />

        {/* Overlay escuro desktop: contrasta a narrativa à esquerda sem apagar o hambúrguer ao centro/direita */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0A0908]/95 from-[8%] via-[#0A0908]/68 via-[36%] to-[#0A0908]/15 to-[66%] lg:block" />
        <div className="absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-[#0A0908]/70 to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/45 to-transparent lg:block" />
      </div>

      {/* Conteúdo Narrativo e CTA */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-73px)] max-w-[1440px] flex-col justify-end px-5 pt-[36svh] pb-10 sm:px-8 sm:pt-[40svh] lg:min-h-[calc(100svh-101px)] lg:justify-center lg:px-12 lg:py-14 xl:px-16">
        <div className="max-w-[520px]">
          <p
            data-hero-kicker
            className="text-[11px] font-medium tracking-[0.24em] text-[#A8A095] uppercase lg:text-xs lg:tracking-[0.26em]"
          >
            Sabaúna <span aria-hidden="true" className="mx-1 text-[#E5A01D] lg:mx-1.5">·</span>{' '}
            Mogi das Cruzes
          </p>

          <h1 className="font-display mt-3 text-[clamp(3.25rem,13.5vw,4.6rem)] leading-[0.87] font-bold tracking-[-0.02em] uppercase text-balance lg:mt-5 lg:text-[clamp(4.25rem,6.4vw,6.75rem)]">
            <span className="block overflow-hidden">
              <span data-hero-title-line className="block text-[#F5F2EB]">
                Sabor que
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-title-line className="block text-[#E5A01D]">
                marca.
              </span>
            </span>
          </h1>

          <p
            data-hero-complement
            className="font-display mt-3 text-xl leading-tight font-semibold tracking-wide text-[#F5F2EB]/95 uppercase sm:text-2xl lg:mt-5 lg:text-[clamp(1.5rem,2.1vw,2.15rem)]"
          >
            Hambúrguer que vira experiência.
          </p>

          <p
            data-hero-copy
            className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#F5F2EB]/85 sm:text-base lg:mt-4 lg:text-[#A8A095] xl:text-[17px]"
          >
            Hambúrgueres, porções e sabores preparados para transformar seu pedido em um momento
            especial.
          </p>

          <div
            data-hero-signature
            className="mt-5 flex items-center gap-3 lg:mt-7"
          >
            <span aria-hidden="true" className="hidden h-px w-8 bg-[#E5A01D]/80 lg:block" />
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E5A01D] uppercase lg:text-xs lg:tracking-[0.3em]">
              Gourmet Experience
            </span>
          </div>

          <div data-hero-cta className="mt-5 lg:mt-7">
            <WhatsAppButton
              href={whatsappHref}
              size="hero"
              ariaLabel="Pedir pelo WhatsApp"
            />
          </div>
        </div>
      </div>

      {/* Assinatura discreta do projeto */}
      <div className="relative z-10 border-t border-white/[0.06] bg-[#0A0908]/80 px-5 py-3 text-center backdrop-blur-sm sm:px-8 lg:px-12">
        <p className="text-[11px] tracking-wider text-[#A8A095]/75">
          Desenvolvido por Mídia Global Digital
        </p>
      </div>
    </section>
  );
}
