import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Home() {
  const location = useLocation()
  const isActive = (path) => location.pathname === path


  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-white">
  {/* NAV */}
<nav className="w-full flex items-center justify-between px-6 lg:px-16 py-5 relative z-50">
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-sky-500 hover:bg-sky-600 rounded text-white">IS</div>
          <div className="font-semibold text-xl tracking-wide">InstallmentSys</div>
        </div>

  {/* desktop links - keep visible reliably during development */}
  <div className="flex items-center gap-8">
          <Link to="/" className={isActive('/') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>Home</Link>
          <Link to="/about" className={isActive('/about') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>About Us</Link>
          <Link to="/contact" className={isActive('/contact') ? 'text-white font-semibold underline' : 'text-slate-200 hover:text-white'}>Contact Us</Link>
          <Link to="/login" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg shadow">Login</Link>
        </div>

        <div className="md:hidden">
          <Link to="/login" className="px-3 py-2 bg-sky-500 text-white rounded-md">Login</Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="flex-1 w-full">
        <div className="max-w-[1300px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[72vh]">
            {/* content */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white drop-shadow-lg">
                Installment management made simple
              </h1>

              <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
                Track installments, streamline collections, generate receipts, and keep agents productive on the move. A demo-first frontend to present workflows, policies, and reporting to your business stakeholders.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/login" className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-medium shadow-lg">Get Started</Link>
                <a href="/about" className="px-6 py-3 border border-slate-700 text-slate-200 rounded-lg hover:bg-slate-800">Learn more</a>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-white/6 backdrop-blur-sm border border-white/6">
                  <div className="font-semibold">Agent workflow</div>
                  <div className="text-slate-300 mt-1 text-sm">Record payments on-the-go, preview receipts, and confirm reminders.</div>
                </div>

                <div className="p-4 rounded-lg bg-white/6 backdrop-blur-sm border border-white/6">
                  <div className="font-semibold">Admin controls</div>
                  <div className="text-slate-300 mt-1 text-sm">Manage agents, configure payment methods, and export reports.</div>
                </div>

                <div className="p-4 rounded-lg bg-white/6 backdrop-blur-sm border border-white/6">
                  <div className="font-semibold">Mock-first</div>
                  <div className="text-slate-300 mt-1 text-sm">Demo-friendly in-memory API for quick testing and training.</div>
                </div>
              </div>
            </div>

            {/* hero visual */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[520px] h-[420px] rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1400&auto=format&fit=crop"
                  alt="field collection demo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-transparent"></div>
                <div className="absolute left-6 bottom-6 text-white">
                  <div className="text-sm opacity-90">Demo UI</div>
                  <div className="text-lg font-semibold">Field-first collections</div>
                </div>
              </div>
            </div>
          </div>

          {/* decorative dotted pattern */}
          <div className="pointer-events-none hidden lg:block absolute right-0 top-32 w-96 h-96 -z-10" aria-hidden>
            <svg className="opacity-10" width="384" height="384" viewBox="0 0 384 384" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs><pattern id="p" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="white"/></pattern></defs>
              <rect width="384" height="384" fill="url(#p)"/>
            </svg>
          </div>
        </div>
      </header>

      {/* FEATURES & CTA */}
      <section  className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 className="text-2xl font-bold text-white/90 text-center">Powerful features for agents and admins</h2>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-white/5 border border-white/6">
              <div className="text-xl font-semibold text-white">Recording & Receipts</div>
              <p className="mt-2 text-slate-300">Record cash or digital payments, attach notes, and preview digital receipts ready to share.</p>
            </div>

            <div className="p-6 rounded-lg bg-white/5 border border-white/6">
              <div className="text-xl font-semibold text-white">Automated Reminders</div>
              <p className="mt-2 text-slate-300">Configure reminder templates on the admin side, agents confirm reminders sent during field visits.</p>
            </div>

            <div className="p-6 rounded-lg bg-white/5 border border-white/6">
              <div className="text-xl font-semibold text-white">Reports & Analytics</div>
              <p className="mt-2 text-slate-300">Export CSVs, review monthly collections and agent performance with easy-to-read charts.</p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/login" className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold shadow">Try the demo</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-16 bg-gradient-to-b from-transparent to-black/10">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <h3 className="text-2xl font-semibold text-white/90 text-center">What early users say</h3>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <blockquote className="p-6 rounded-lg bg-white/6 border border-white/6">
              <p className="text-slate-200">"Easy to demo with clients — the in-browser API made walkthroughs painless."</p>
              <footer className="mt-4 text-slate-300">— Sarah, Collections Manager</footer>
            </blockquote>

            <blockquote className="p-6 rounded-lg bg-white/6 border border-white/6">
              <p className="text-slate-200">"Great for training new agents; UI is focused and uncluttered."</p>
              <footer className="mt-4 text-slate-300">— Ahmed, Field Lead</footer>
            </blockquote>

            <blockquote className="p-6 rounded-lg bg-white/6 border border-white/6">
              <p className="text-slate-200">"Reporting helped us understand weekly collection trends during pilot tests."</p>
              <footer className="mt-4 text-slate-300">— Priya, Finance</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 lg:px-12 py-16">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-white/90">Built for field agents and admins</h2>
          <p className="text-slate-300 max-w-3xl mx-auto">
            InstallmentSys helps small teams manage payment plans, send reminders, and keep clean records of collections. No external dependencies — runs fully in your browser for demos.
          </p>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="border-t border-white/6 py-8 px-6 lg:px-12 text-sm text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} InstallmentSys — Built with Genz Developers</div>
          <div className="flex gap-6 items-center">
            <a href="mailto:hello@example.com" className="hover:text-white">hello@example.com</a>
            <a href="tel:+123456789" className="hover:text-white">+1 234 567 89</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
// ...existing code...
