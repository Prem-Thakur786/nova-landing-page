const plans = [
  {
    name: 'Starter',
    price: '$19',
    period: '/mo',
    desc: 'Perfect for solo founders and side projects.',
    features: [
      '1 project',
      'Basic analytics dashboard',
      'Email support',
      'Community access',
    ],
    featured: false,
    cta: 'Start for free',
  },
  {
    name: 'Growth',
    price: '$49',
    period: '/mo',
    desc: 'For growing teams that need more power.',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      'Custom domain',
      'Team collaboration',
    ],
    featured: true,
    cta: 'Get started',
  },
  {
    name: 'Scale',
    price: '$99',
    period: '/mo',
    desc: 'Enterprise-grade for large organizations.',
    features: [
      'Everything in Growth',
      'Team workspaces',
      'Custom reports',
      'Dedicated manager',
      'SLA guarantee',
    ],
    featured: false,
    cta: 'Contact sales',
  },
]

function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="glow-cyan top-0 right-0 animate-pulse-slow" />

      <div className="relative mx-auto max-w-6xl px-5">
 
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            Pricing
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Simple, <span className="gradient-text">transparent pricing</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            No hidden fees. Cancel anytime. Start free and scale as you grow.
          </p>
        </div>

     
        <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                plan.featured
                  ? 'border-2 border-violet-500/70 bg-gradient-to-b from-violet-600/15 to-indigo-600/10 shadow-2xl shadow-violet-500/20'
                  : 'glass border border-white/10 hover:border-white/20'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-1 text-xs font-bold shadow-lg shadow-violet-500/40">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{plan.desc}</p>
                <p className="mt-5 flex items-end gap-1">
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                  <span className="mb-1 text-slate-400">{plan.period}</span>
                </p>
              </div>

              <ul className="my-7 flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-xs text-violet-400">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-auto w-full rounded-xl py-3 font-semibold transition hover:-translate-y-0.5 ${
                  plan.featured
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-500 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50'
                    : 'glass border border-white/15 text-slate-300 hover:border-violet-500/50 hover:text-white'
                }`}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}

export default Pricing
