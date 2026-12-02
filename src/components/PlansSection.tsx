import { MEMBERSHIP_PLANS, MembershipPlan } from '../data/gymData';

interface PlansSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  return (
    <section
      id="plans"
      className="py-section bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-primary dark:text-dark-primary">
              Membership Plans
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-surface dark:text-dark-on-surface text-balance">
              Simple, Transparent Pricing<span className="text-crimson">.</span>
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Select a plan to reserve a walk-in trial pass or enquire directly on WhatsApp at Tagore
            Nagar Group No. 4.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`h-full bg-light-surface-container dark:bg-dark-surface-container ${
                plan.featured
                  ? 'border-2 border-crimson'
                  : 'border border-light-outline-variant dark:border-dark-outline-variant'
              } rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg`}
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm uppercase tracking-wider ${
                        plan.featured
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-light-outline dark:text-dark-outline'
                      }`}
                    >
                      {plan.kicker}
                    </span>
                    {plan.badge && (
                      <span
                        className={`px-gutter-sm py-0.5 rounded-sm font-label text-label-sm uppercase whitespace-nowrap ${
                          plan.featured
                            ? 'bg-crimson text-on-crimson'
                            : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface">
                    {plan.title}
                  </h3>
                  <p className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {plan.price}{' '}
                    <span className="font-body text-body-md text-light-outline dark:text-dark-outline">
                      {plan.period}
                    </span>
                  </p>
                </header>

                <ul
                  className={`flex flex-col gap-gutter-sm font-body text-body-md ${
                    plan.featured
                      ? 'text-light-on-surface dark:text-dark-on-surface'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-base text-light-primary dark:text-dark-primary shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer>
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-sm font-headline text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson ${
                    plan.featured
                      ? 'bg-crimson text-on-crimson hover:bg-light-primary'
                      : 'bg-transparent border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-base ${
                      plan.featured ? 'text-on-crimson' : 'text-whatsapp'
                    }`}
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span>{plan.ctaLabel}</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
