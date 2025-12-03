// components/Footer.tsx
const Footer = ()=>{
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Same subtle grid as hero */}
      <div className="absolute inset-0 opacity-10">
        <div 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          className="h-full w-full"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 text-center md:text-left">
          {/* Brand + Tagline */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-black bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
              Arslan Design
            </h3>
            <p className="mt-4 text-lg text-purple-200">
              From zero to $100k+ full-stack developer in 6 months — even if you’ve never coded before.
            </p>
            <p className="mt-6 text-sm text-gray-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-purple-300">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#curriculum" className="hover:text-purple-400 transition">Curriculum</a></li>
              <li><a href="#testimonials" className="hover:text-purple-400 transition">Success Stories</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition">FAQ</a></li>
              <li><a href="#enroll" className="hover:text-purple-400 transition">Enroll Now</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-purple-300">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#curriculum" className="hover:text-purple-400 transition">Curriculum</a></li>
              <li><a href="#testimonials" className="hover:text-purple-400 transition">Success Stories</a></li>
              <li><a href="#faq" className="hover:text-purple-400 transition">FAQ</a></li>
              <li><a href="#enroll" className="hover:text-purple-400 transition">Enroll Now</a></li>
            </ul>
          </div>
          
        </div>

        {/* Bottom line */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
          <p>
            Made by Arslan ❤️{" "}
            <a href="#" className=" hover:text-purple-400">Privacy</a> •{" "}
            <a href="#" className=" hover:text-purple-400">Terms</a> •{" "}
            <a href="#" className=" hover:text-purple-400">Refund Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer