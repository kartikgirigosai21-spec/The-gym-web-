import { GYM_CONTACT } from '../data/gymData';

export function Footer() {
  return (
    <footer className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-xl pb-24">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
            {GYM_CONTACT.name}
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {GYM_CONTACT.fullAddress}
          </p>
        </div>
        <div className="flex items-center gap-gutter-lg">
          <a
            href={GYM_CONTACT.phoneHref}
            className="font-mono text-mono-md tabular-nums text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            {GYM_CONTACT.phoneDisplay}
          </a>
          <span className="font-label text-label-sm text-light-outline dark:text-dark-outline">
            © 2026 {GYM_CONTACT.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
