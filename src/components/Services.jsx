const services = [
  {
    icon: '🎨',
    title: 'UI Strategy',
    description: 'Plan user journeys and interfaces with a clean design system that scales across your entire product.',
    color: 'from-violet-500/20 to-indigo-500/20',
    border: 'hover:border-violet-500/60',
  },
  {
    icon: '⚡',
    title: 'Rapid Development',
    description: 'Ship polished pages quickly with reusable components and battle-tested code patterns.',
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'hover:border-cyan-500/60',
  },
  {
    icon: '📈',
    title: 'Performance Audit',
    description: 'Improve speed, accessibility, and SEO scores with focused, data-driven optimization passes.',
    color: 'from-emerald-500/20 to-teal-500/20',
    border: 'hover:border-emerald-500/60',
  },
  {
    icon: '🔒',
    title: 'Security Review',
    description: 'Identify vulnerabilities early with automated scanning and expert security recommendations.',
    color: 'from-rose-500/20 to-pink-500/20',
    border: 'hover:border-rose-500/60',
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    description: 'Built-in workflows for design handoff, code review, and cross-functional team alignment.',
    color: 'from-amber-500/20 to-orange-500/20',
    border: 'hover:border-amber-500/60',
  },
  {
    icon: '🚀',
    title: 'Launch Support',
    description: 'Go live with confidence — deployment pipelines, monitoring, and post-launch support included.',
    color: 'from-violet-500/20 to-pink-500/20',
    border: 'hover:border-violet-500/60',
  },
]

function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="glow-violet bottom-0 left-1/2 -translate-x-1/2 animate-pulse-slow" />

      <div className="relative mx-auto max-w-6xl px-5">
  
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            What we offer
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Everything you need to{' '}
            <span className="gradient-text">launch with impact</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            A complete toolkit for modern product teams — from strategy to deployment.
          </p>
        </div>

 
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className={`group glass rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${s.border}`}
            >
              <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-2xl ${s.color}`}>
                {s.icon}
              </div>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.description}</p>
              <p className="mt-4 text-sm font-semibold text-violet-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                Learn more →
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
