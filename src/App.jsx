import Hero from './components/Hero'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const navItems = [
  { label: 'Home',         anchor: 'home' },
  { label: 'Services',     anchor: 'services' },
  { label: 'Pricing',      anchor: 'pricing' },
  { label: 'Testimonials', anchor: 'testimonials' },
]

function App() {
  return (
    <div className="min-h-screen bg-[#020817] text-slate-50">

  
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
        <div className="glass flex w-full max-w-5xl items-center justify-between rounded-2xl px-5 py-3">
     
          <span className="gradient-text text-lg font-extrabold tracking-tight">
            NovaUI
          </span>

          {/* Nav links */}
          <nav className="hidden gap-6 text-sm text-slate-400 sm:flex" aria-label="Primary">
            {navItems.map(({ label, anchor }) => (
              <button
                key={anchor}
                type="button"
                className="transition-colors duration-200 hover:text-white"
                onClick={() => scrollTo(anchor)}
              >
                {label}
              </button>
            ))}
          </nav>

  
          <button
            type="button"
            className="rounded-xl bg-linear-to-r from-violet-600 to-indigo-500 px-4 py-2 text-sm font-semibold shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:shadow-violet-500/40"
            onClick={() => scrollTo('pricing')}
          >
            Get Started
          </button>
        </div>
      </header>

   
      <main>
        <Hero onStart={() => scrollTo('pricing')} onDemo={() => scrollTo('services')} />
        <Services />
        <Pricing />
        <Testimonials />
        <CTA onStart={() => scrollTo('pricing')} />
      </main>


      <footer className="mt-20 border-t border-white/10 py-10 text-center text-sm text-slate-500">
        <p className="gradient-text mb-1 text-base font-bold">NovaUI</p>
        <p>© {new Date().getFullYear()} NovaUI. Crafted for modern teams.</p>
      </footer>
    </div>
  )
}

export default App
