const highlights = ['Fast setup', 'Mobile-first', 'Production-ready', 'Open source']

function Hero({ onStart, onDemo }) {
  return (
    <section
      id="home"
      className="grid-bg relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
  
      <div className="glow-violet -top-20 -left-20 animate-pulse-slow" />
      <div className="glow-cyan top-1/3 -right-10 animate-pulse-slow" />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-2">

     
          <div className="animate-fade-up">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Now in public beta
            </span>

            <h1 className="mt-4 text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Build products
              <br />
              <span className="gradient-text">users love.</span>
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-400">
              NovaUI gives startups and teams a complete design system to ship
              beautiful, fast, and accessible product pages — in days, not months.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-500 px-6 py-3 font-semibold shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5 hover:shadow-violet-500/50"
                onClick={onStart}
              >
                Start for free →
              </button>
              <button
                type="button"
                className="glass rounded-xl px-6 py-3 font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:text-white"
                onClick={onDemo}
              >
                See how it works
              </button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Key highlights">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-400"
                >
                  <span className="text-violet-400">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — stat cards */}
          <div className="animate-fade-up-slow flex flex-col gap-4">
            <div className="animate-float glass rounded-2xl p-6 shadow-2xl">
              <p className="text-sm font-medium text-slate-400">Monthly Growth</p>
              <p className="mt-2 text-5xl font-extrabold gradient-text">+240%</p>
              <p className="mt-1 text-sm text-slate-500">avg. across all customers</p>
              <div className="mt-4 flex gap-1">
                {[40, 65, 50, 80, 60, 90, 75, 100].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-linear-to-t from-violet-600 to-indigo-400 opacity-80"
                    style={{ height: `${h * 0.5}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="animate-float-delayed glass rounded-2xl p-5 shadow-xl">
                <p className="text-sm text-slate-400">User Rating</p>
                <p className="mt-1 text-3xl font-extrabold">4.9<span className="text-lg text-slate-400">/5</span></p>
                <p className="mt-1 text-xs text-slate-500">from 2,400+ reviews</p>
              </div>
              <div className="animate-float-delayed-2 glass rounded-2xl p-5 shadow-xl">
                <p className="text-sm text-slate-400">Teams using</p>
                <p className="mt-1 text-3xl font-extrabold">12k<span className="text-lg text-slate-400">+</span></p>
                <p className="mt-1 text-xs text-slate-500">worldwide</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
