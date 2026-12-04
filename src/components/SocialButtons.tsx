import { useId } from 'react';
import { INSTAGRAM_URL } from '../data/jotasData';

export function WhatsAppIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2C6.506 2 2.028 6.478 2.028 12.003c0 1.763.461 3.486 1.337 5.004L2 22l5.106-1.339a9.96 9.96 0 0 0 4.925 1.298h.004c5.524 0 10.003-4.478 10.003-10.003C22.038 6.478 17.556 2 12.031 2Zm5.822 14.234c-.246.693-1.434 1.324-1.994 1.404-.508.074-1.168.105-1.884-.122-.434-.138-.99-.322-1.703-.63-2.996-1.293-4.953-4.327-5.103-4.527-.149-.2-1.219-1.622-1.219-3.095 0-1.473.772-2.196 1.046-2.495.274-.299.598-.374.797-.374.2 0 .399.002.573.01.184.009.43-.07.673.513.249.6.847 2.071.922 2.221.075.15.125.324.025.524-.1.2-.15.324-.299.499-.15.175-.314.39-.449.524-.15.15-.306.312-.131.611.175.3.776 1.281 1.667 2.076 1.146 1.022 2.111 1.339 2.41 1.489.3.15.474.125.649-.075.175-.2.748-.873.947-1.172.2-.3.399-.25.673-.15.274.1 1.744.823 2.044.973.299.15.499.225.573.349.075.125.075.724-.171 1.417Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  href: string;
  ariaLabel?: string;
  size?: 'sm' | 'hero' | 'md' | 'lg';
  fullWidthMobile?: boolean;
  className?: string;
}

export function WhatsAppButton({
  href,
  ariaLabel = 'Contato pelo WhatsApp',
  size = 'md',
  fullWidthMobile = false,
  className = '',
}: WhatsAppButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'min-h-[40px] px-4 py-2 text-xs sm:text-sm gap-2'
      : size === 'hero'
        ? 'min-h-[44px] sm:min-h-[46px] px-6 py-2.5 sm:px-6 sm:py-3 text-sm gap-2'
        : size === 'lg'
          ? 'min-h-[50px] px-7 py-3.5 text-sm sm:text-base gap-2.5'
          : 'min-h-[48px] px-6 py-3 text-sm gap-2';

  const iconClasses =
    size === 'hero' || size === 'sm'
      ? 'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-105'
      : 'h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105';

  const widthClasses = fullWidthMobile ? 'w-full sm:w-auto' : '';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`group inline-flex items-center justify-center rounded-xl bg-[#25D366] font-semibold tracking-wide text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_-8px_rgba(37,211,102,0.42)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#20bd5a] hover:shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] ${sizeClasses} ${widthClasses} ${className}`}
    >
      <WhatsAppIcon className={iconClasses} />
      <span>WhatsApp</span>
    </a>
  );
}

export function InstagramIcon({ className = 'h-5 w-5 shrink-0' }: { className?: string }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
      <rect
        x="6.2"
        y="6.2"
        width="11.6"
        height="11.6"
        rx="3.4"
        stroke="#FFFFFF"
        strokeWidth="1.65"
      />
      <circle cx="12" cy="12" r="2.75" stroke="#FFFFFF" strokeWidth="1.65" />
      <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

export function InstagramAccess({ className = '' }: { className?: string }) {
  const url = INSTAGRAM_URL.trim();
  const baseClasses =
    'group inline-flex min-h-[40px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#141210]/90 px-4 py-2 text-xs font-medium tracking-wide text-[#F5F2EB]/90 whitespace-nowrap transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#1C1916] hover:text-white active:translate-y-0 active:scale-[0.98] sm:text-sm';

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A01D] ${className}`}
      >
        <InstagramIcon className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105" />
        <span>Acompanhe no Instagram</span>
      </a>
    );
  }

  return (
    <span
      data-instagram-pending="true"
      title="Link oficial do Instagram será ativado em breve"
      className={`${baseClasses} cursor-default ${className}`}
    >
      <InstagramIcon className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <span>Acompanhe no Instagram</span>
    </span>
  );
}
