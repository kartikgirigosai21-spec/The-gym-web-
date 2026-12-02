import { useEffect } from 'react';
import { TrainingProgram } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ProgramModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onBookZoneTrial: (programTitle: string) => void;
}

export function ProgramModal({
  program,
  onClose,
  onBookZoneTrial,
}: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-dark-surface-container border border-dark-outline-variant rounded-sm overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 shrink-0 overflow-hidden bg-dark-surface-container-lowest">
          <ResilientImage
            src={program.image}
            alt={program.imageAlt}
            fallbackTitle={program.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container via-dark-surface-container/40 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close zone details"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 bg-dark-surface-container-lowest/90 border border-dark-outline-variant text-dark-on-surface rounded-sm hover:bg-crimson hover:text-on-crimson hover:border-crimson transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-9 h-9 bg-crimson text-on-crimson rounded-sm shrink-0">
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                {program.icon}
              </span>
            </span>
            <h3
              id="program-modal-title"
              className="font-display text-headline-lg-mobile md:text-headline-lg uppercase text-dark-on-surface"
            >
              {program.title} Zone
            </h3>
          </div>
        </div>

        <div className="p-gutter-lg sm:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-lg">
          <p className="font-body text-body-lg text-dark-on-surface text-pretty">
            {program.zoneFocus}
          </p>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
              Equipment &amp; Setup
            </h4>
            <ul className="grid grid-cols-1 gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
              {program.equipment.map((item) => (
                <li key={item} className="flex items-start gap-gutter-sm py-1">
                  <span
                    className="material-symbols-outlined text-base text-crimson shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md border-t border-dark-outline-variant pt-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                Session Structure
              </span>
              <span className="font-body text-body-md text-dark-on-surface">
                {program.sessionFormat}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                Recommended Hours
              </span>
              <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
                {program.bestHours}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-2.5 rounded-sm border border-dark-outline-variant text-dark-on-surface font-headline text-label-lg uppercase tracking-wider hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookZoneTrial(program.title)}
              className="inline-flex items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-lg py-2.5 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span>Book Free {program.title} Trial</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                north_east
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
