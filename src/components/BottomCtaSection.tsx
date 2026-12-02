import { buildWhatsAppUrl, CTA_FLOOR_IMAGE, GYM_CONTACT } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface BottomCtaSectionProps {
  onBookTrial: () => void;
}

export function BottomCtaSection({ onBookTrial }: BottomCtaSectionProps) {
  return (
    <section className="relative bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={CTA_FLOOR_IMAGE.src}
          alt={CTA_FLOOR_IMAGE.alt}
          fallbackTitle="The Black House Gym Floor"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest via-dark-surface-container-lowest/85 to-dark-surface-container-lowest/45" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section lg:py-24 flex flex-col gap-gutter-lg items-start">
        <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface dark:text-dark-on-surface max-w-2xl text-balance">
          Your <span className="text-crimson">Strongest</span> Version Starts Here
          <span className="text-crimson">.</span>
        </h2>
        <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
          Walk in today at Tagore Nagar Group No. 4 or message us on WhatsApp to book your free
          trial workout.
        </p>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <a
            href={buildWhatsAppUrl(
              "Hi The Black House, I'd like to book a trial session."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href={GYM_CONTACT.phoneHref}
            className="inline-flex items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              call
            </span>
            <span>Call {GYM_CONTACT.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onBookTrial}
            className="inline-flex items-center justify-center gap-gutter-sm bg-dark-surface-container/80 border border-dark-outline-variant text-dark-on-surface px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book Trial Pass</span>
          </button>
        </div>
      </div>
    </section>
  );
}
