export interface HeroStat {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface TrainingProgram {
  id: 'strength' | 'conditioning' | 'personal-training';
  title: string;
  icon: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  zoneFocus: string;
  equipment: string[];
  sessionFormat: string;
  bestHours: string;
}

export interface MembershipPlan {
  id: 'monthly' | 'quarterly' | 'annual';
  kicker: string;
  badge?: string;
  title: string;
  price: string;
  period: string;
  featured: boolean;
  features: string[];
  ctaLabel: string;
  whatsappText: string;
}

export interface DaySchedule {
  day: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ...
  hours: string;
  openMinutes: number;
  closeMinutes: number;
}

export const GYM_CONTACT = {
  name: 'The Black House',
  shortLocation: 'Vikhroli, Mumbai',
  fullKicker: 'Tagore Nagar Group No. 4 · Vikhroli East, Mumbai',
  addressLines: [
    'Sm Mandir Marg, Tagore Nagar Group No. 4,',
    'Near Walmiki Nagar Building,',
    'Mumbai, Maharashtra 400083',
  ],
  fullAddress:
    'Sm Mandir Marg, Tagore Nagar Group No. 4, Near Walmiki Nagar Building, Mumbai, Maharashtra 400083',
  phoneDisplay: '077382 97727',
  phoneHref: 'tel:+917738297727',
  whatsappNumber: '917738297727',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=The+Black+House+Sm+mandir+marg+Tagore+Nagar+Group+no+4+Near+Walmiki+Nagar+building+Mumbai+Maharashtra+400083',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_athlete_1796217653504.jpg',
  alt: 'Athlete clapping chalk dust inside The Black House gym',
};

export const CTA_FLOOR_IMAGE = {
  src: '/src/assets/images/cta_floor_1796217654686.jpg',
  alt: 'Inside The Black House gym floor with squat racks and overhead lighting',
};

export const HERO_STATS: HeroStat[] = [
  {
    id: 'opening',
    icon: 'schedule',
    value: '5:30 AM',
    label: 'Mon–Sat Opening',
  },
  {
    id: 'access',
    icon: 'fitness_center',
    value: '18 HRS',
    label: 'Daily Floor Access',
  },
  {
    id: 'coaching',
    icon: 'workspace_premium',
    value: '1-ON-1',
    label: 'Certified Coaching',
  },
  {
    id: 'sunday',
    icon: 'calendar_today',
    value: '7 DAYS',
    label: 'Open Sundays 9–5',
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'strength',
    title: 'Strength',
    icon: 'exercise',
    shortDescription: 'Power racks, deadlift platforms, and heavy dumbbells.',
    image: '/src/assets/images/program_strength_1796217653658.jpg',
    imageAlt: 'Strength training with heavy barbell deadlift',
    zoneFocus: 'Progressive overload, barbell mechanics, and compound hypertrophy.',
    equipment: [
      'Competition power racks & squat stations',
      'Rubberized Olympic deadlift platforms',
      'Calibrated steel barbells & iron plates',
      'Heavy hex dumbbells (2.5 kg to 50 kg)',
      'Plate-loaded leg press, lat pulldown & cable towers',
    ],
    sessionFormat: '60–75 min structured compound lifts + accessory work',
    bestHours: '5:30 AM – 8:30 AM or 2:00 PM – 5:00 PM for open racks',
  },
  {
    id: 'conditioning',
    title: 'Conditioning',
    icon: 'bolt',
    shortDescription: 'Battle ropes, cardio machines, and fat-burn circuits.',
    image: '/src/assets/images/program_conditioning_1796217653700.jpg',
    imageAlt: 'Conditioning workout with battle ropes',
    zoneFocus: 'Metabolic capacity, sprint intervals, and athletic stamina.',
    equipment: [
      'Heavy-gauge battle ropes & plyo boxes',
      'Commercial treadmills & elliptical cross-trainers',
      'Kettlebells, slam balls & resistance sleds',
      'Dedicated turf lane for prowler pushes & agility',
    ],
    sessionFormat: '40–50 min interval circuits & heart-rate conditioning',
    bestHours: '6:00 AM – 10:00 AM & 6:30 PM – 9:30 PM',
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    icon: 'person',
    shortDescription: 'Customised 1-on-1 coaching for your strength goals.',
    image: '/src/assets/images/program_personal_1796217654985.jpg',
    imageAlt: 'Personal trainer spotting dumbbell press',
    zoneFocus: 'Form correction, periodised programming, and weekly accountability.',
    equipment: [
      'Full access to Strength & Conditioning zones',
      'Baseline movement & body composition check',
      'Custom 12-week progressive training log',
      'Macro & daily protein intake coaching',
    ],
    sessionFormat: '60 min dedicated 1-on-1 coached floor sessions',
    bestHours: 'Flexible slots scheduled 6:00 AM – 10:30 PM',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    kicker: 'Flexible Start',
    title: 'Monthly Plan',
    price: '₹1,500',
    period: '/ month',
    featured: false,
    features: [
      'Full gym floor & free weights access',
      'Cardio & conditioning zone',
      'General floor trainer guidance',
      'Locker & changing room access',
    ],
    ctaLabel: 'Enquire Monthly',
    whatsappText:
      "Hi The Black House, I want to enquire about the Monthly Plan (₹1,500).",
  },
  {
    id: 'quarterly',
    kicker: 'Most Popular',
    badge: 'Save ₹600',
    title: 'Quarterly Plan',
    price: '₹3,900',
    period: '/ 3 months',
    featured: true,
    features: [
      'Everything in Monthly Plan',
      'Initial body composition & goal check',
      'Customised 12-week workout split',
      'Basic nutrition & protein guidance',
    ],
    ctaLabel: 'Enquire Quarterly',
    whatsappText:
      "Hi The Black House, I want to enquire about the Quarterly Plan (₹3,900).",
  },
  {
    id: 'annual',
    kicker: 'Best Value',
    badge: 'Save ₹6,000',
    title: 'Annual Plan',
    price: '₹11,999',
    period: '/ year',
    featured: false,
    features: [
      'Unlimited 7-day access all year',
      '2 complimentary 1-on-1 PT sessions',
      'Up to 30 days membership freeze',
      'Quarterly progress & strength review',
    ],
    ctaLabel: 'Enquire Annual',
    whatsappText:
      "Hi The Black House, I want to enquire about the Annual Plan (₹11,999).",
  },
];

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  { day: 'Monday', dayIndex: 1, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Tuesday', dayIndex: 2, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Wednesday', dayIndex: 3, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Thursday', dayIndex: 4, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Friday', dayIndex: 5, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Saturday', dayIndex: 6, hours: '5:30 AM – 11:30 PM', openMinutes: 330, closeMinutes: 1410 },
  { day: 'Sunday', dayIndex: 0, hours: '9:00 AM – 5:00 PM', openMinutes: 540, closeMinutes: 1020 },
];

export function getCurrentGymStatus(now: Date = new Date()): {
  dayIndex: number;
  dayName: string;
  isOpen: boolean;
  statusLabel: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
    const hourVal = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
    const minVal = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = hourVal * 60 + minVal;

    const match =
      WEEKLY_SCHEDULE.find((item) => item.day === weekdayPart) ?? WEEKLY_SCHEDULE[0];

    const isOpen =
      totalMinutes >= match.openMinutes && totalMinutes < match.closeMinutes;

    const closeText = match.dayIndex === 0 ? '5:00 PM' : '11:30 PM';
    const nextOpenText = match.dayIndex === 6 && totalMinutes >= match.closeMinutes
      ? 'Opens Sunday 9:00 AM'
      : match.dayIndex === 0 && totalMinutes < match.openMinutes
        ? 'Opens today 9:00 AM'
        : 'Opens 5:30 AM';

    return {
      dayIndex: match.dayIndex,
      dayName: match.day,
      isOpen,
      statusLabel: isOpen
        ? `Open now · Closes ${closeText} IST`
        : `Closed now · ${nextOpenText} IST`,
    };
  } catch {
    return {
      dayIndex: 1,
      dayName: 'Monday',
      isOpen: true,
      statusLabel: 'Open Mon–Sat 5:30 AM – 11:30 PM',
    };
  }
}

export const TRAINING_SLOTS = [
  'Morning (5:30 AM – 10:00 AM)',
  'Midday (10:00 AM – 4:00 PM)',
  'Evening (4:00 PM – 11:30 PM)',
  'Sunday (9:00 AM – 5:00 PM)',
];
