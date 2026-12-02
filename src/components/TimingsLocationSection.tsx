import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  getCurrentGymStatus,
  GYM_CONTACT,
  WEEKLY_SCHEDULE,
} from '../data/gymData';

interface TimingsLocationSectionProps {
  onEnquireWalkIn: () => void;
}

export function TimingsLocationSection({ onEnquireWalkIn }: TimingsLocationSectionProps) {
  const [status, setStatus] = useState(() => getCurrentGymStatus());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getCurrentGymStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(GYM_CONTACT.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="timings"
      className="py-section border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Weekly Operating Timings Table */}
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-dark-primary">
              Weekly Schedule
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface dark:text-dark-on-surface">
              Gym Timings<span className="text-crimson">.</span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Early morning to late night access six days a week, plus Sunday training hours.
            </p>
            <p className="font-mono text-mono-md tabular-nums text-dark-on-surface pt-1">
              {status.statusLabel}
            </p>
          </div>

          <div className="w-full overflow-x-auto bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-high dark:bg-dark-surface-container-high">
                  <th
                    scope="col"
                    className="px-gutter-lg py-3 font-headline text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface"
                  >
                    Day
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-lg py-3 font-headline text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface text-right"
                  >
                    Hours
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {WEEKLY_SCHEDULE.map((row) => {
                  const isToday = row.dayIndex === status.dayIndex;
                  const isSunday = row.dayIndex === 0;
                  return (
                    <tr
                      key={row.day}
                      className={
                        isToday || isSunday
                          ? 'bg-light-surface-container-high dark:bg-dark-surface-container-high transition-colors duration-state-change'
                          : 'hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change'
                      }
                    >
                      <td
                        className={`px-gutter-lg py-3.5 font-title text-title-md ${
                          isSunday
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        <span>{row.day}</span>
                        {isToday && (
                          <span className="ml-2 font-label text-label-sm uppercase tracking-wider text-crimson">
                            · Today
                          </span>
                        )}
                      </td>
                      <td
                        className={`px-gutter-lg py-3.5 font-mono text-mono-md tabular-nums text-right whitespace-nowrap ${
                          isSunday
                            ? 'text-light-primary dark:text-dark-primary'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {row.hours}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Address, Contact & WhatsApp Card */}
        <div id="location" className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-dark-primary">
              Visit Us
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface dark:text-dark-on-surface">
              Location &amp; Contact<span className="text-crimson">.</span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Drop in for a trial session or message us directly on WhatsApp for fee details.
            </p>
          </div>

          <article className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 bg-crimson text-on-crimson rounded-sm shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      location_on
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg uppercase text-light-on-surface dark:text-dark-on-surface">
                      {GYM_CONTACT.name}
                    </h3>
                    <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {GYM_CONTACT.addressLines[0]}
                      <br />
                      {GYM_CONTACT.addressLines[1]}
                      <br />
                      {GYM_CONTACT.addressLines[2]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high font-label text-label-sm uppercase tracking-wider transition-colors duration-state-change shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-start gap-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-lg">
                <span className="inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary rounded-sm shrink-0">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    call
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-light-outline dark:text-dark-outline">
                    Direct Phone &amp; WhatsApp
                  </span>
                  <a
                    href={GYM_CONTACT.phoneHref}
                    className="font-mono text-headline-md tabular-nums text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                  >
                    {GYM_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <footer className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm">
              <a
                href={buildWhatsAppUrl(
                  "Hi The Black House, I'd like to enquire about joining the gym."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chat
                </span>
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={GYM_CONTACT.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-transparent border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  directions
                </span>
                <span>Get Directions</span>
              </a>
            </footer>

            <button
              type="button"
              onClick={onEnquireWalkIn}
              className="inline-flex w-full items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                event_available
              </span>
              <span>Reserve Free Trial Pass</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
