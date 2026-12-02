import { TRAINING_PROGRAMS, TrainingProgram } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onSelectProgram: (program: TrainingProgram) => void;
}

export function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="py-section border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Left Editorial Column */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-dark-primary">
              Training Zones
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface dark:text-dark-on-surface text-balance">
              Stronger Everyday<span className="text-crimson">.</span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Commercial-grade iron, functional turf, and hands-on coaching built for Tagore
              Nagar&apos;s hardest-working lifters.
            </p>
          </div>
          <div>
            <a
              href="#plans"
              className="inline-flex items-center justify-center gap-gutter-sm bg-transparent border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <span>Explore Plans</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                north_east
              </span>
            </a>
          </div>
        </div>

        {/* Right 3 Program Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {TRAINING_PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => onSelectProgram(program)}
              aria-label={`Inspect ${program.title} training zone`}
              className="group relative h-80 w-full text-left bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-crimson rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            >
              <ResilientImage
                src={program.image}
                alt={program.imageAlt}
                fallbackTitle={program.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/60 to-transparent" />

              <div className="relative w-full p-gutter-md flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-9 h-9 bg-crimson text-on-crimson rounded-sm">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    {program.icon}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-label text-label-sm uppercase tracking-wider text-dark-on-surface/80 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-state-change">
                  <span>Zone Details</span>
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </div>

              <div className="relative p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {program.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {program.shortDescription}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
