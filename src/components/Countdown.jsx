// components/UrgencyFooter.tsx
import { useState, useEffect } from "react";

const Countdown = ()=> {
   const deadline = new Date("2026-01-10T23:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <section className="bg-gradient-to-r from-purple-900 via-pink-900 to-purple-900 py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          {/* Short hook */}
          <div className="text-white">
            <p className="text-2xl font-black">
              <span className="text-yellow-300">Only 87 spots</span> left at $997
            </p>
            <p className="text-lg text-gray-200">Price jumps to $1,997 when timer ends</p>
          </div>

          {/* Compact countdown */}
          <div className="flex gap-4">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <div className="bg-black/50 backdrop-blur rounded-lg px-5 py-4 shadow-xl">
                  <span className="text-4xl font-black text-yellow-300 tabular-nums">
                    {value.toString().padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-wider text-purple-200">
                  {unit === "d" ? "Days" : unit === "h" ? "Hours" : unit === "m" ? "Min" : "Sec"}
                </p>
              </div>
            ))}
          </div>

          {/* Short CTA */}
          <a
            href="#enroll"
            className="inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-5 font-bold text-white shadow-xl transition hover:scale-105"
          >
            Claim My Spot Now
          </a>
        </div>
      </div>
    </section>
  );

  
}

export default Countdown