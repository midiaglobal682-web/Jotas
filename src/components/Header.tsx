import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppLink } from '../data/jotasData';
import { WhatsAppButton } from './SocialButtons';

interface SectionNavItem {
  id: string;
  label: string;
  subtitle?: string;
}

const KNOWN_SECTION_LABELS: Record<string, { label: string; subtitle: string }> = {
  hero: { label: 'Início', subtitle: 'Apresentação da casa' },
  cardapio: { label: 'Cardápio', subtitle: 'Monte seu pedido completo' },
  destaques: { label: 'Destaques', subtitle: 'Burgers e porções' },
  experiencia: { label: "A JOTA'S", subtitle: 'Identidade e ambiente' },
  galeria: { label: 'Galeria', subtitle: 'Detalhes e sabores reais' },
  localizacao: { label: 'Localização', subtitle: 'Endereço e entregas' },
  'pedido-final': { label: 'Pedir pelo WhatsApp', subtitle: 'Contato direto' },
};

const FALLBACK_SECTIONS: SectionNavItem[] = Object.entries(KNOWN_SECTION_LABELS).map(
  ([id, info]) => ({
    id,
    label: info.label,
    subtitle: info.subtitle,
  })
);

function discoverLandingSections(): SectionNavItem[] {
  if (typeof document === 'undefined') return FALLBACK_SECTIONS;

  const sectionEls = Array.from(
    document.querySelectorAll<HTMLElement>('main > section[id]')
  );
  if (sectionEls.length === 0) return FALLBACK_SECTIONS;

  return sectionEls.map((el) => {
    const id = el.id;
    const known = KNOWN_SECTION_LABELS[id];
    if (known) {
      return { id, label: known.label, subtitle: known.subtitle };
    }

    const headingText = el.querySelector('h1, h2, h3')?.textContent?.trim();
    return {
      id,
      label: headingText || id,
    };
  });
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [logoError, setLogoError] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sections, setSections] = useState<SectionNavItem[]>(FALLBACK_SECTIONS);

  useEffect(() => {
    setSections(discoverLandingSections());
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    setSections(discoverLandingSections());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    setIsMenuOpen(false);

    const target = document.getElementById(sectionId);
    if (!target) return;

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    const offsetTop = Math.max(0, targetTop - (sectionId === 'hero' ? headerHeight : headerHeight - 1));

    window.scrollTo({
      top: sectionId === 'hero' ? 0 : offsetTop,
      behavior: 'smooth',
    });
  }, []);

  const primaryDesktopLinks = sections.filter((s) =>
    ['cardapio', 'destaques', 'experiencia', 'localizacao'].includes(s.id)
  );

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0A0908]/92 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2 sm:gap-6 sm:px-8 lg:px-12 lg:py-2.5">
          {/* Zona 1: Logomarca Oficial */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            aria-label="JOTA'S Burger — Gourmet Experience"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
          >
            {!logoError ? (
              <img
                src={BRAND_INFO.officialLogo}
                alt="JOTA'S Burguer — Gourmet Experience"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-auto object-contain sm:h-16 lg:h-20"
              />
            ) : (
              <span className="font-display text-2xl font-bold tracking-tight text-[#F5F2EB] whitespace-nowrap">
                {BRAND_INFO.name}
              </span>
            )}
          </a>

          {/* Zona 2: Navegação rápida no Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {primaryDesktopLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="relative py-1 text-sm font-medium text-[#A8A095] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F5F2EB] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#E5A01D] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: WhatsApp + MENU */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <WhatsAppButton
              href={buildWhatsAppLink()}
              size="sm"
              ariaLabel="Pedir pelo WhatsApp"
              className="!px-3.5 sm:!px-4"
            />

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="header-section-menu"
              aria-label="Abrir menu de navegação das seções"
              className="group inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#E5A01D]/45 bg-[#141210] px-3 py-2 text-xs font-bold tracking-wider text-[#F5F2EB] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#E5A01D] hover:bg-[#E5A01D] hover:text-[#0A0908] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] sm:px-4 sm:text-sm"
            >
              <Menu className="h-4 w-4 shrink-0 text-[#E5A01D] transition-colors duration-200 group-hover:text-[#0A0908]" aria-hidden="true" />
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {/* Painel de Navegação de Seções (Aberto sob demanda via botão MENU) */}
      {isMenuOpen && (
        <div
          id="header-section-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navegação pelas seções do site"
          className="fixed inset-0 z-50 flex justify-end bg-[#0A0908]/80 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[100dvh] w-full max-w-sm flex-col border-l border-white/10 bg-[#141210] text-[#F5F2EB] shadow-2xl"
          >
            {/* Cabeçalho do Menu */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E5A01D] uppercase">
                  {BRAND_INFO.name}
                </p>
                <h2 className="font-display text-2xl font-bold tracking-wide text-[#F5F2EB] uppercase">
                  Navegar pelo site
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Fechar menu"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#141210] text-[#F5F2EB] transition-colors hover:border-[#E5A01D] hover:text-[#E5A01D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Links Dinâmicos das Seções Existentes */}
            <nav
              aria-label="Seções da landing page"
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-6"
            >
              <ul className="divide-y divide-white/[0.06]">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(section.id);
                      }}
                      className="group flex min-h-[56px] items-center justify-between gap-4 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A01D]"
                    >
                      <div className="flex items-baseline gap-3.5 min-w-0">
                        <span className="font-display text-sm font-bold text-[#E5A01D]/85 tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <span className="font-display block text-2xl leading-tight font-bold tracking-wide text-[#F5F2EB] uppercase transition-colors group-hover:text-[#E5A01D]">
                            {section.label}
                          </span>
                          {section.subtitle && (
                            <span className="block text-xs text-[#A8A095]">
                              {section.subtitle}
                            </span>
                          )}
                        </div>
                      </div>

                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#A8A095] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#E5A01D]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Rodapé do Menu */}
            <div className="border-t border-white/[0.08] bg-[#0A0908] px-5 py-4 sm:px-6">
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/10 bg-[#141210] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#A8A095] uppercase transition-colors hover:border-[#E5A01D]/50 hover:text-[#F5F2EB]"
              >
                Fechar navegação
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
