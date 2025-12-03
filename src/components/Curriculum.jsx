const Curriculum = ()=>{

  const modules = [
    {
      week: "Weeks 1–4",
      title: "Foundation → Pro in 30 Days",
      projects: ["Portfolio site", "Weather app with API", "Netflix clone UI"],
      outcome: "You’ll write clean React code faster than most mid-level devs",
    },
    {
      week: "Weeks 5–8",
      title: "Full-Stack Mastery",
      projects: ["Twitter clone (auth + real-time)", "E-commerce store with Stripe", "Chat app with WebSockets"],
      outcome: "Deploy 3 production-grade apps that impress hiring managers",
    },
    {
      week: "Weeks 9–12",
      title: "Advanced + Job-Ready Systems",
      projects: ["SaaS dashboard (multi-tenant)", "AI-powered app with OpenAI API", "Your own startup MVP"],
      outcome: "Build apps that make money — not just homework",
    },
    {
      week: "Weeks 13–24",
      title: "Job Hunting Bootcamp (included)",
      projects: ["Custom resume + portfolio", "100+ tailored applications", "Mock interviews with senior devs"],
      outcome: "Land $60k–$150k remote job — even in this market",
    },
  ];

  return (
    <section className="bg-white pt-28 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        {/* Headline */}
        <div className="text-center mb-16 w-9/12 mx-auto">
          <h2 className="text-5xl sm:text-6xl leading-[1.2] font-black text-gray-900">
            Here’s Exactly What You’ll{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Build & Master
            </span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Zero theory. 100% project-based. Every single thing you learn gets used in a real app you can show employers (or launch for profit).
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {modules.map((m, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-8 shadow-lg transition-all hover:shadow-2xl hover:border-purple-400"
            >
              {/* Floating week badge */}
              <div className="absolute -top-5 left-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-xl">
                {m.week}
              </div>

              <h3 className="mt-8 text-2xl font-black text-gray-900 mb-4">
                {m.title}
              </h3>

              {/* Projects */}
              <ul className="space-y-4 mb-8">
                {m.projects.map((proj, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex-shrink-0" />
                    <span className="text-lg text-gray-700 font-medium">{proj}</span>
                  </li>
                ))}
              </ul>

              {/* Outcome */}
              <div className="mt-8 p-5 bg-purple-50 rounded-xl border border-purple-200">
                <p className="text-purple-900 font-bold text-lg">
                  Outcome → {m.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Curriculum