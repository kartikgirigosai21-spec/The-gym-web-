import { FormEvent, useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  GYM_CONTACT,
  MEMBERSHIP_PLANS,
  TRAINING_SLOTS,
} from '../data/gymData';

export type EnquirySelection = 'trial' | 'monthly' | 'quarterly' | 'annual';

export interface SavedTrialPass {
  passCode: string;
  fullName: string;
  phone: string;
  selection: EnquirySelection;
  focus: string;
  slot: string;
  createdAt: string;
}

interface EnquiryModalProps {
  isOpen: boolean;
  initialSelection: EnquirySelection;
  initialFocus?: string;
  onClose: () => void;
}

const PLAN_OPTIONS: { id: EnquirySelection; label: string; sublabel: string }[] = [
  { id: 'trial', label: 'Free Trial Pass', sublabel: '1-day walk-in' },
  ...MEMBERSHIP_PLANS.map((plan) => ({
    id: plan.id as EnquirySelection,
    label: plan.title,
    sublabel: `${plan.price} ${plan.period}`,
  })),
];

const FOCUS_OPTIONS = ['Strength', 'Conditioning', 'Personal Training'];

const STORAGE_KEY = 'tbh_trial_pass_v1';

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function generatePassCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `TBH-${randomDigits}`;
}

export function EnquiryModal({
  isOpen,
  initialSelection,
  initialFocus = 'Strength',
  onClose,
}: EnquiryModalProps) {
  const [selection, setSelection] = useState<EnquirySelection>(initialSelection);
  const [focus, setFocus] = useState<string>(initialFocus);
  const [slot, setSlot] = useState<string>(TRAINING_SLOTS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<SavedTrialPass | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelection(initialSelection);
      setFocus(initialFocus);
      setError(null);
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored && initialSelection === 'trial' && !fullName) {
          const parsed = JSON.parse(stored) as SavedTrialPass;
          if (parsed?.passCode) {
            setConfirmedPass(parsed);
          }
        } else {
          setConfirmedPass(null);
        }
      } catch {
        setConfirmedPass(null);
      }
    }
  }, [isOpen, initialSelection, initialFocus, fullName]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPlanMeta =
    PLAN_OPTIONS.find((item) => item.id === selection) ?? PLAN_OPTIONS[0];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const cleanedPhone = normalizeIndianPhone(phone);

    if (trimmedName.length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const pass: SavedTrialPass = {
      passCode: generatePassCode(),
      fullName: trimmedName,
      phone: cleanedPhone,
      selection,
      focus,
      slot,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pass));
    } catch {
      // Ignore storage quota issues gracefully
    }
    setError(null);
    setConfirmedPass(pass);
  }

  function handleStartNew() {
    setConfirmedPass(null);
    setError(null);
  }

  const activePass = confirmedPass;
  const whatsappEnquiryMessage = activePass
    ? `Hi The Black House, I booked pass ${activePass.passCode} (${
        PLAN_OPTIONS.find((p) => p.id === activePass.selection)?.label ?? 'Membership'
      }). Name: ${activePass.fullName}, Mobile: ${activePass.phone}, Zone: ${
        activePass.focus
      }, Slot: ${activePass.slot}.`
    : `Hi The Black House, I'd like to enquire about the ${selectedPlanMeta.label} (${selectedPlanMeta.sublabel}) for ${focus} during ${slot}.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/80"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-dark-surface-container border border-dark-outline-variant rounded-sm overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="px-gutter-lg sm:px-gutter-xl py-gutter-lg bg-dark-surface-container-lowest border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
              {GYM_CONTACT.shortLocation}
            </span>
            <h3
              id="enquiry-modal-title"
              className="font-display text-headline-md md:text-headline-lg uppercase text-dark-on-surface"
            >
              {activePass ? 'Walk-In Pass Ready' : 'Start Training'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="inline-flex items-center justify-center w-10 h-10 bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-sm hover:bg-crimson hover:text-on-crimson hover:border-crimson transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {activePass ? (
          <div className="p-gutter-lg sm:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-lg">
            <div className="bg-dark-surface-container-high border border-crimson rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-dark-primary">
                    Pass Reference
                  </span>
                  <p className="font-mono text-headline-md text-dark-on-surface tabular-nums">
                    {activePass.passCode}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-crimson text-on-crimson px-3 py-1 rounded-sm font-label text-label-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    verified
                  </span>
                  <span>Confirmed</span>
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md text-body-md">
                <div>
                  <dt className="font-label text-label-sm uppercase text-dark-outline">Member</dt>
                  <dd className="text-dark-on-surface font-title">{activePass.fullName}</dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm uppercase text-dark-outline">Mobile</dt>
                  <dd className="text-dark-on-surface font-mono tabular-nums">
                    {activePass.phone}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm uppercase text-dark-outline">Plan</dt>
                  <dd className="text-dark-on-surface">
                    {PLAN_OPTIONS.find((p) => p.id === activePass.selection)?.label}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-sm uppercase text-dark-outline">
                    Zone Focus
                  </dt>
                  <dd className="text-dark-on-surface">{activePass.focus}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-label text-label-sm uppercase text-dark-outline">
                    Preferred Slot
                  </dt>
                  <dd className="text-dark-on-surface font-mono text-mono-md">{activePass.slot}</dd>
                </div>
              </dl>
            </div>

            <p className="font-body text-body-md text-dark-on-surface-variant">
              Show this pass code at the front desk in Tagore Nagar Group No. 4 or send it directly
              to our coaches on WhatsApp to confirm your floor slot.
            </p>

            <div className="flex flex-col sm:flex-row gap-gutter-md">
              <a
                href={buildWhatsAppUrl(whatsappEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chat
                </span>
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleStartNew}
                className="px-gutter-lg py-3 rounded-sm border border-dark-outline-variant text-dark-on-surface font-headline text-label-lg uppercase tracking-wider hover:bg-dark-surface-container-high transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                New Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-gutter-lg sm:p-gutter-xl overflow-y-auto flex flex-col gap-gutter-lg"
          >
            {/* Plan Selector */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                1. Select Plan or Trial
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                {PLAN_OPTIONS.map((option) => {
                  const active = selection === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelection(option.id)}
                      className={`p-3 rounded-sm border text-left transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'bg-dark-surface-container-high border-crimson text-dark-on-surface'
                          : 'bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-outline'
                      }`}
                    >
                      <div className="font-headline text-title-md uppercase text-dark-on-surface">
                        {option.label}
                      </div>
                      <div className="font-mono text-label-sm text-dark-primary tabular-nums">
                        {option.sublabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Training Focus */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                2. Primary Focus
              </span>
              <div className="grid grid-cols-3 gap-gutter-sm">
                {FOCUS_OPTIONS.map((item) => {
                  const active = focus === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFocus(item)}
                      className={`px-3 py-2.5 rounded-sm border font-headline text-label-sm uppercase tracking-wider text-center transition-colors duration-state-change whitespace-nowrap truncate cursor-pointer ${
                        active
                          ? 'bg-crimson border-crimson text-on-crimson'
                          : 'bg-dark-surface-container-low border-dark-outline-variant text-dark-on-surface-variant hover:border-dark-outline'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Slot */}
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="enquiry-slot"
                className="font-label text-label-sm uppercase tracking-wider text-dark-outline"
              >
                3. Preferred Workout Window
              </label>
              <select
                id="enquiry-slot"
                value={slot}
                onChange={(event) => setSlot(event.target.value)}
                className="w-full bg-dark-surface-container-lowest border border-dark-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-dark-on-surface focus:outline-none focus:border-crimson"
              >
                {TRAINING_SLOTS.map((slotLabel) => (
                  <option key={slotLabel} value={slotLabel}>
                    {slotLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="enquiry-name"
                  className="font-label text-label-sm uppercase tracking-wider text-dark-outline"
                >
                  Full Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="e.g. Rohan Sawant"
                  className="w-full bg-dark-surface-container-lowest border border-dark-outline-variant rounded-sm px-3.5 py-2.5 font-body text-body-md text-dark-on-surface placeholder:text-dark-outline/60 focus:outline-none focus:border-crimson"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="enquiry-phone"
                  className="font-label text-label-sm uppercase tracking-wider text-dark-outline"
                >
                  Mobile Number
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="10-digit mobile"
                  className="w-full bg-dark-surface-container-lowest border border-dark-outline-variant rounded-sm px-3.5 py-2.5 font-mono text-mono-md text-dark-on-surface placeholder:text-dark-outline/60 focus:outline-none focus:border-crimson"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-gutter-sm px-3.5 py-2.5 rounded-sm bg-dark-error-container border border-crimson text-dark-on-error-container font-body text-body-md"
              >
                <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-crimson text-on-crimson px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:bg-light-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Generate Walk-In Pass</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  north_east
                </span>
              </button>

              <a
                href={buildWhatsAppUrl(whatsappEnquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm bg-whatsapp text-on-whatsapp px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  chat
                </span>
                <span>Direct WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
