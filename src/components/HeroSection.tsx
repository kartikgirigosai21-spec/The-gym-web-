import {
  buildWhatsAppUrl,
  GYM_CONTACT,
  HERO_IMAGE,
  HERO_STATS,
} from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookTrial: () => void;
}

export function HeroSection({ onBookTrial }: HeroSectionProps) {
  return (
    <section className="relative bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          className="w-full h-full object-cover object-center"
          fallbackTitle="The Black House"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest via-dark-surface-container-lowest/85 to-dark-surface-container-lowest/35" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Hero Copy */}
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-dark-primary">
              {GYM_CONTACT.fullKicker}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-light-on-surface dark:text-dark-on-surface text-balance">
              Built Different.
              <br />
              <span className="text-crimson">The Black House.</span>
            </h1>
            <div className="w-32 h-1 bg-crimson rounded-sm" />
          </div>

          <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface max-w-prose text-pretty">
            Discipline today. Dominate tomorrow. Train with heavy free weights, Olympic lifting
            platforms, and dedicated conditioning zones—open from 5:30 AM Monday to Saturday.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#plans"
              className="inline-flex items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>View Gym Plans</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                north_east
              </span>
            </a>

            <a
              href={buildWhatsAppUrl(
                "Hi The Black House, I'd like to enquire about membership and timings."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={onBookTrial}
              className="inline-flex items-center justify-center gap-gutter-sm bg-dark-surface-container/80 border border-dark-outline-variant text-dark-on-surface px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>Book Free Trial</span>
            </button>
          </div>
        </div>

        {/* Right Vertical Stat Column */}
        <aside className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md lg:border-l lg:border-dark-outline-variant lg:pl-gutter-xl">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="bg-light-surface-container/90 dark:bg-dark-surface-container/90 border border-light-outline-variant dark:border-dark-outline-variant rounded-sm p-gutter-md flex items-center gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-2xl text-light-primary dark:text-dark-primary shrink-0"
                aria-hidden="true"
              >
                {stat.icon}
              </span>
              <div>
                <p className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {stat.value}
                </p>
                <p className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
}
