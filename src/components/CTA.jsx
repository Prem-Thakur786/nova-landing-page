function CTA({ onStart }) {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-10">
      <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-linear-to-br from-violet-600/20 via-indigo-600/15 to-cyan-600/10 p-12 text-center shadow-2xl shadow-violet-500/10">
        {/* Inner glow */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl bg-linear-to-br from-violet-500/5 to-transparent" />

        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          Limited time offer
        </span>

        <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Ready to build something{' '}
          <span className="gradient-text">extraordinary?</span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-slate-400">
          Join 12,000+ teams already shipping faster with NovaUI. Start free — no credit card needed.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-500 px-8 py-3.5 font-semibold shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5 hover:shadow-violet-500/50"
            onClick={onStart}
          >
            Get started for free →
          </button>
          <button
            type="button"
            className="glass rounded-xl border border-white/15 px-8 py-3.5 font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:text-white"
          >
            Talk to sales
          </button>
        </div>

        <p className="mt-5 text-xs text-slate-500">14-day free trial · No credit card · Cancel anytime</p>
      </div>
    </section>
  )
}

export default CTA
