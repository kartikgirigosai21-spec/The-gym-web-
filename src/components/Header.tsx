import { useState } from 'react';
import { GYM_CONTACT } from '../data/gymData';

interface HeaderProps {
  onStartTraining: () => void;
}

const NAV_LINKS = [
  { href: '#programs', label: 'Programs' },
  { href: '#plans', label: 'Plans' },
  { href: '#timings', label: 'Timings' },
  { href: '#location', label: 'Location' },
];

export function Header({ onStartTraining }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title (single line) */}
        <a
          href="#top"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson rounded-sm"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 bg-crimson text-on-crimson rounded-sm shrink-0">
            <span className="material-symbols-outlined text-lg md:text-xl" aria-hidden="true">
              fitness_center
            </span>
          </span>
          <span className="font-headline text-title-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0">
            {GYM_CONTACT.name}
          </span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-headline text-label-lg uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:underline underline-offset-8 decoration-crimson decoration-2 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onStartTraining}
            className="inline-flex items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-md md:px-gutter-lg py-2.5 md:py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            <span>Start Training</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              north_east
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-headline text-label-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:text-crimson py-2.5 px-2 rounded-sm transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <a
            href={GYM_CONTACT.phoneHref}
            className="mt-2 inline-flex items-center gap-gutter-sm py-2.5 px-2 border-t border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <span className="material-symbols-outlined text-base text-crimson" aria-hidden="true">
              call
            </span>
            <span>{GYM_CONTACT.phoneDisplay}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
