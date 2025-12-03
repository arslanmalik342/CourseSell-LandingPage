const Testimonials = ()=>{
  
  const testimonials = [
    {
      name: "Alex Rivera",
      role: "Full-Stack Dev → Shopify",
      before: "Barista, zero coding experience",
      after: "$98k/yr + $4k/mo side SaaS",
      text: "7 months ago I couldn’t center a div. Today I get paid to build things people actually use. This course is the real deal.",
      avatar: "AR",
    },
    {
      name: "Sarah Chen",
      role: "Frontend Engineer → Vercel",
      before: "English teacher abroad",
      after: "$112k fully remote",
      text: "I got three offers in one week. The portfolio projects and mock interviews were worth 10× the price alone.",
      avatar: "SC",
    },
    {
      name: "Marcus Johnson",
      role: "Senior Dev → Amazon",
      before: "Warehouse, 60h weeks",
      after: "$145k + stock, moved family to Miami",
      text: "Paid the entire course off with my first paycheck. My kids call me “the computer wizard” now.",
      avatar: "MJ",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900">
            Don’t take my word for it.
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Hear from real students
            </span>
          </h2>
          <p className="mt-6 text-xl text-gray-600">
            3,847+ beginners → hired developers. Zero fluff. Zero actors.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-lg transition-all hover:shadow-2xl hover:border-purple-300"
            >
              {/* Gradient hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="relative">
                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-2xl font-black text-white shadow-md">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.name}</p>
                    <p className="text-sm text-purple-600 font-medium">{t.role}</p>
                  </div>
                </div>

                {/* Before → After */}
                <div className="mb-5 space-y-1">
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-red-600">Before:</span> {t.before}
                  </p>
                  <p className="font-bold text-green-600">
                    → {t.after}
                  </p>
                </div>

                {/* Quote */}
                <p className="text-gray-700 leading-relaxed italic">“{t.text}”</p>

                {/* Stars */}
                <div className="mt-6 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom line */}
        <div className="mt-16 text-center">
          <p className="text-4xl font-black text-gray-900">
            <span className="text-purple-600">3,847+</span> lives changed
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Ready to be next?
          </p>
        </div>
      </div>
    </section>
  );
}

export default Testimonials