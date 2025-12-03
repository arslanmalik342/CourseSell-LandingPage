const Faqs = ()=>{

  const faqs = [
    {
      q: "I’ve never coded before. Is this really for complete beginners?",
      a: "Yes — 89% of my students start with zero experience. You don’t need to know what a variable is. We start from “this is a keyboard” and end with you building full-stack apps and landing $80k+ jobs.",
    },
    {
      q: "How much time do I need per week?",
      a: "Most students invest 15–20 hours/week and finish in 5–7 months. You get lifetime access + all future updates, so you can go faster or slower — no pressure.",
    },
    {
      q: "What if I get stuck or need help?",
      a: "You get access to our private Discord with 3,800+ students + daily live Q&A sessions with me and my team. Stuck for more than 15 minutes? Post it — someone (often me) will help you instantly.",
    },
    {
      q: "Is there a guarantee? What if it doesn’t work for me?",
      a: "30-day money-back guarantee, no questions asked. Plus an insane 365-day “get hired or get refunded” guarantee — if you complete the course, build the projects, apply to jobs using my system and don’t land a dev job within 12 months, I’ll refund you 100%.",
    },
  ];

  return (
    <section className="bg-white pb-24 pt-4">
      <div className="mx-auto max-w-7xl px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900">
            Got Questions?
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              We’ve Got Answers
            </span>
          </h2>
        </div>

        {/* FAQ Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-gray-200 bg-gray-50/50 p-8 transition-all hover:border-purple-400 hover:bg-purple-50/30 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-700 transition-colors">
                {faq.q}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
}

export default Faqs