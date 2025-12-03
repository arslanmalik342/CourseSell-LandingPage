// components/Hero.tsx

const Hero = ()=> {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900` text-white">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-black/50">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="text-center">
          {/* Urgency Badge */}
          <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-bold uppercase tracking-wider mb-8">
            <span className="animate-pulse">Rocket</span>
            New Cohort Starts January 2026 — Only 200 Spots Left
          </div>

          {/* MAIN HEADLINE – Bulletproof Hook */}
          <h1 className="mx-auto max-w-6xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Go From Zero to Hired
            </span>
            <br />
            <span className="text-white">
              as a <span className="text-purple-400">Full-Stack Developer</span> in
            </span>{" "}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-purple-500/40 blur-xl rounded-lg" />
              <span className="relative text-yellow-300">6 Months</span>
            </span>
            <br />
            
          </h1>

          {/* Sub-headline with proof */}
          <p className="mx-auto mt-8 max-w-3xl text-xl sm:text-2xl font-medium text-gray-200 leading-relaxed">
            Join <span className="text-purple-300 font-bold">3,847+</span> beginners who landed{" "}
            <span className="font-bold">
              $60,000–$120,000 remote jobs
            </span>{" "}
            using my battle-tested system — no degree, no bootcamp debt.
          </p>

          {/* CTA Buttons – Pure Tailwind */}
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#enroll"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-6 text-lg font-bold text-white shadow-2xl shadow-purple-500/50 transition-all hover:scale-105 hover:shadow-purple-500/70"
            >
              Get the Free Roadmap First
              <svg className="h-6 w-6 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="#masterclass"
              className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-white/40 bg-white/10 px-10 py-6 text-lg font-bold backdrop-blur hover:bg-white/20 transition-all"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.752 11.168l-6.525-3.763A1 1 0 007 8.243v7.514a1 1 0 001.227.969l6.525-1.632a1 1 0 00.773-.969v-2.94a1 1 0 00-.773-.969z"/>
                <path fillRule="evenodd" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" clipRule="evenodd"/>
              </svg>
              Watch Free 2-Hour Masterclass
            </a>
          </div>

          {/* Mini Trust Bar */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-gray-300">
            <div className="flex items-center gap-3">
              <span className="text-4xl">Code</span>
              <span className="mt-2">400+ hours of real projects</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-400 text-2xl">★★★★★</span>
              <span>4.9/5 from 1,200+ students</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-green-400 font-bold text-2xl">92%</span>
              <span>land jobs in ≤9 months</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

export default Hero