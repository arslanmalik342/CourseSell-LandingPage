const About = ()=>{
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Photo + proof stack */}
          <div className="order-2 lg:order-1 space-y-8">
            {/* Main photo placeholder (replace src with your real photo) */}
            <div className="relative mx-auto lg:mx-0 max-w-md">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/author.jpg" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating proof badges */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-5 shadow-2xl">
                <p className="text-3xl font-black">$4.2M</p>
                <p className="text-sm">earned by students</p>
              </div>
              <div className="absolute -top-6 -left-6 bg-black text-white rounded-xl p-5 shadow-2xl">
                <p className="text-3xl font-black">3,847+</p>
                <p className="text-sm">students hired</p>
              </div>
            </div>
          </div>

          {/* Right — Story + credibility */}
          <div className="order-1 lg:order-2">
            <p className="text-purple-600 font-bold uppercase tracking-wider mb-4">
              Meet your mentor
            </p>

            <h2 className="text-2xl sm:text-6xl font-black text-gray-900 leading-tight">
              I used to be exactly where you are right now.
            </h2>

            <div className="mt-8 space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Hey, I’m <span className="font-bold text-purple-600">I'm Arslan</span>. 
                5 years ago I was broke, living in my mom’s basement, and teaching myself to code at 2 a.m. while working a dead-end retail job.
              </p>
              <p>
                Fast-forward → I’ve built multiple 6-figure SaaS products, worked at companies like Vercel & Stripe, and now I’ve helped <span className="font-bold text-purple-600">3,847+</span> complete beginners land remote dev jobs paying $60k–$150k+.
              </p>
              
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-3">
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-semibold">Ex-Vercel & Stripe engineer</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-3">
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.478 0-8.268-2.943-9.542-7z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-semibold">Built 3 SaaS to $10k+/mo</span>
              </div>
            </div>

            {/* Final hook */}         
          </div>
        </div>
      </div>
    </section>
  );
}

export default About