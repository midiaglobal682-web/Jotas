import { useState } from 'react';
import { BRAND_INFO, buildWhatsAppLink } from '../data/jotasData';
import { WhatsAppButton } from './SocialButtons';

const NAV_LINKS = [
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Destaques', href: '#destaques' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export function Header() {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0A0908]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2 sm:gap-8 sm:px-8 lg:px-12 lg:py-2.5">
        {/* Zona 1: Logomarca Oficial */}
        <a
          href="#hero"
          aria-label="JOTA'S Burger — Gourmet Experience"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
        >
          {!logoError ? (
            <img
              src={BRAND_INFO.officialLogo}
              alt="JOTA'S Burguer — Gourmet Experience"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-14 w-auto object-contain sm:h-16 lg:h-20"
            />
          ) : (
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5F2EB] whitespace-nowrap">
              {BRAND_INFO.name}
            </span>
          )}
        </a>

        {/* Zona 2: Navegação Compacta */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#A8A095] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F5F2EB] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#E5A01D] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação Principal WhatsApp */}
        <div className="flex items-center shrink-0">
          <WhatsAppButton
            href={buildWhatsAppLink()}
            size="sm"
            ariaLabel="Pedir pelo WhatsApp"
          />
        </div>
      </div>
    </header>
  );
}
