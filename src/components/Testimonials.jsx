const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO at Luminary',
    initials: 'SC',
    color: 'from-violet-500 to-indigo-500',
    text: 'NovaUI cut our frontend development time in half. The components are clean, accessible, and look stunning out of the box.',
    stars: 5,
  },
  {
    name: 'Marcus Reid',
    role: 'Founder at Stackly',
    initials: 'MR',
    color: 'from-cyan-500 to-blue-500',
    text: 'We launched our landing page in 2 days instead of 2 weeks. The design system is exactly what a fast-moving startup needs.',
    stars: 5,
  },
  {
    name: 'Priya Nair',
    role: 'Product Lead at Orbit',
    initials: 'PN',
    color: 'from-emerald-500 to-teal-500',
    text: 'The performance audit service alone was worth it. Our Lighthouse score went from 62 to 98 in a single sprint.',
    stars: 5,
  },
  {
    name: 'James Okafor',
    role: 'Engineer at Nexus',
    initials: 'JO',
    color: 'from-rose-500 to-pink-500',
    text: 'Best investment we made this quarter. The team collaboration features keep design and engineering perfectly in sync.',
    stars: 5,
  },
  {
    name: 'Lena Müller',
    role: 'Designer at Forma',
    initials: 'LM',
    color: 'from-amber-500 to-orange-500',
    text: 'Finally a UI kit that actually looks good in production. Not just in Figma. Our users noticed the difference immediately.',
    stars: 5,
  },
  {
    name: 'David Park',
    role: 'CEO at Velo',
    initials: 'DP',
    color: 'from-violet-500 to-pink-500',
    text: 'NovaUI gave us the confidence to ship faster. The support team is incredibly responsive and genuinely helpful.',
    stars: 5,
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="glow-violet top-1/2 left-0 -translate-y-1/2 animate-pulse-slow" />

      <div className="relative mx-auto max-w-6xl px-5">
    
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Testimonials
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Loved by <span className="gradient-text">12,000+ teams</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Don't take our word for it — here's what real customers say.
          </p>
        </div>

  
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="glass flex flex-col gap-4 rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              <Stars count={t.stars} />
              <p className="flex-1 text-sm leading-relaxed text-slate-300">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
