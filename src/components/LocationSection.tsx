import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppLink, DELIVERY_ZONES } from '../data/jotasData';
import { WhatsAppButton } from './SocialButtons';

gsap.registerPlugin(ScrollTrigger);

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Rua José Triboni, 44, Praça Expedicionários, Sabaúna, Mogi das Cruzes - SP, 08850-100'
)}`;

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('[data-loc-left]', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-loc-left-group]',
            start: 'top 90%',
            once: true,
          },
        });

        gsap.from('[data-loc-card]', {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-loc-right-group]',
            start: 'top 90%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const whatsappHref = buildWhatsAppLink(
    "Olá! Conheci a JOTA'S Burger pelo site e gostaria de informações sobre atendimento e pedidos."
  );

  return (
    <section
      id="localizacao"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#141210] py-16 text-[#F5F2EB] sm:py-24 lg:py-32"
    >
      {/* Brilho ambiente quente sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[15%] h-[420px] w-[420px] rounded-full bg-[#E5A01D]/[0.05] blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Coluna Esquerda: Título, Endereço em Destaque e Ações */}
          <div data-loc-left-group className="space-y-8 lg:col-span-7">
            <div data-loc-left className="space-y-4">
              <p className="text-xs font-medium tracking-[0.26em] text-[#E5A01D] uppercase">
                Localização e Funcionamento
              </p>

              <h2 className="font-display max-w-2xl text-[clamp(2.75rem,5.8vw,4.75rem)] leading-[0.89] font-bold tracking-tight text-[#F5F2EB] uppercase text-balance">
                Onde a experiência acontece.
              </h2>
            </div>

            {/* Endereço em destaque editorial */}
            <div data-loc-left className="border-y border-white/[0.08] py-7 sm:py-8">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5A01D]/35 bg-[#0A0908] text-[#E5A01D] shrink-0"
                >
                  <MapPin className="h-5 w-5" />
                </span>

                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#A8A095] uppercase">
                    Endereço
                  </p>
                  <address className="not-italic">
                    <p className="font-display text-3xl leading-tight font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-4xl">
                      {BRAND_INFO.address.street}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-[#F5F2EB]/90 sm:text-lg">
                      {BRAND_INFO.address.reference} — {BRAND_INFO.address.neighborhood},{' '}
                      {BRAND_INFO.address.city} – {BRAND_INFO.address.state}
                    </p>
                    <p className="mt-1 text-sm text-[#A8A095] tabular-nums">
                      CEP {BRAND_INFO.address.zip}
                    </p>
                  </address>
                </div>
              </div>
            </div>

            {/* Botões de Ação */}
            <div
              data-loc-left
              className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-xl bg-[#E5A01D] px-6 py-3 text-sm font-bold tracking-wider text-[#0A0908] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f0b035] active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] sm:w-auto"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Abrir no Google Maps</span>
                <ExternalLink
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <WhatsAppButton
                href={whatsappHref}
                size="md"
                fullWidthMobile
                ariaLabel="Conversar pelo WhatsApp"
              />
            </div>
          </div>

          {/* Coluna Direita: Entregas Confirmadas & Cartão de Rota */}
          <div data-loc-right-group className="space-y-6 lg:col-span-5">
            {/* Bloco de Entregas e Contato */}
            <div
              data-loc-card
              className="rounded-xl border border-white/[0.08] bg-[#0A0908] p-6 sm:p-8"
            >
              <div className="flex items-start gap-3.5 border-b border-white/[0.08] pb-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#141210] text-[#E5A01D] shrink-0"
                >
                  <Clock className="h-4 w-4" />
                </span>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#E5A01D] uppercase">
                    Horário de Entregas
                  </p>
                  <p className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-[26px]">
                    Sexta-feira, sábado e domingo
                  </p>
                  <p className="text-sm text-[#A8A095] sm:text-base">
                    Entregas até{' '}
                    <span className="font-semibold text-[#F5F2EB] tabular-nums">22h30</span>.
                  </p>
                </div>
              </div>

              {/* Regiões de entrega confirmadas */}
              <div className="border-b border-white/[0.08] py-5">
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#A8A095] uppercase">
                  Áreas e Taxas de Entrega
                </p>
                <ul className="space-y-2.5">
                  {DELIVERY_ZONES.map((zone) => (
                    <li
                      key={zone.area}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="text-[#F5F2EB]/90">
                        {zone.area}
                        {zone.note ? (
                          <span className="text-[#A8A095]"> · {zone.note}</span>
                        ) : null}
                      </span>
                      <span className="font-display text-lg font-bold text-[#E5A01D] tabular-nums shrink-0">
                        {zone.feeFormatted}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contato confirmado */}
              <div className="flex items-baseline justify-between gap-4 pt-5">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#A8A095] uppercase">
                  WhatsApp
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] tabular-nums transition-colors duration-200 hover:text-[#E5A01D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Cartão Visual de Rota para o Mapa */}
            <a
              data-loc-card
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir endereço da JOTA'S Burger na Praça Expedicionários no Google Maps"
              className="group relative block overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A0908] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E5A01D]/50 active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
            >
              {/* Malha arquitetônica abstrata */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 140"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 36 H400 M0 88 H400 M85 0 V140 M210 0 V140 M325 0 V140 M30 140 L170 0 M230 140 L370 0"
                  stroke="#E5A01D"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>

              <div className="relative flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#E5A01D] uppercase">
                    Como Chegar
                  </p>
                  <p className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                    {BRAND_INFO.address.reference}
                  </p>
                  <p className="text-xs text-[#A8A095]">
                    {BRAND_INFO.address.neighborhood} · {BRAND_INFO.address.city} –{' '}
                    {BRAND_INFO.address.state}
                  </p>
                </div>

                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5A01D]/40 bg-[#141210] text-[#E5A01D] shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#E5A01D] group-hover:text-[#0A0908]">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
