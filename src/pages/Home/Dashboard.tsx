import { Image } from "@/components/ui/image";
import { Bookmark, ArrowRight } from "lucide-react";

// ─── SVG Mock Assets ────────────────────────────────────────────────────────

const brutalistSvg = `<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b131a" />
      <stop offset="100%" stop-color="#141d26" />
    </linearGradient>
    <linearGradient id="wallGrad1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3a4c5a" />
      <stop offset="100%" stop-color="#212d38" />
    </linearGradient>
    <linearGradient id="wallGrad2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#273541" />
      <stop offset="100%" stop-color="#0e151c" />
    </linearGradient>
    <linearGradient id="columnGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#475b6d" />
      <stop offset="50%" stop-color="#263440" />
      <stop offset="100%" stop-color="#121a22" />
    </linearGradient>
    <linearGradient id="overlay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="0" />
      <stop offset="50%" stop-color="#000000" stop-opacity="0.1" />
      <stop offset="85%" stop-color="#050608" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#050608" stop-opacity="1" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#skyGrad)" />
  <path d="M 20 180 L 220 220 L 220 280 L 20 240 Z" fill="#172027" stroke="#25323e" stroke-width="2" />
  <path d="M 20 240 L 220 280 L 220 480 L 20 420 Z" fill="url(#wallGrad2)" />
  <rect x="35" y="195" width="170" height="60" fill="#0c1116" transform="skewY(11.3) translate(5, -20)" rx="4" />
  <text x="45" y="235" font-family="'Impact', 'Arial Black', sans-serif" font-size="24" font-weight="900" fill="#4d5f6e" transform="skewY(11.3) translate(5, -20)" letter-spacing="2">SAFM WORK</text>
  <rect x="230" y="120" width="140" height="400" fill="url(#wallGrad1)" rx="8" />
  <line x1="250" y1="140" x2="250" y2="480" stroke="#0e151c" stroke-width="4" />
  <line x1="275" y1="140" x2="275" y2="480" stroke="#0e151c" stroke-width="4" />
  <line x1="300" y1="140" x2="300" y2="480" stroke="#0e151c" stroke-width="4" />
  <line x1="325" y1="140" x2="325" y2="480" stroke="#0e151c" stroke-width="4" />
  <line x1="350" y1="140" x2="350" y2="480" stroke="#0e151c" stroke-width="4" />
  <rect x="230" y="120" width="140" height="400" fill="none" stroke="#475b6d" stroke-width="2" rx="8" />
  <path d="M 380 180 A 70 25 0 0 1 520 180 L 520 520 A 70 25 0 0 1 380 520 Z" fill="url(#columnGrad)" />
  <ellipse cx="450" cy="180" rx="70" ry="25" fill="#3a4c5a" stroke="#475b6d" stroke-width="2" />
  <line x1="410" y1="205" x2="410" y2="520" stroke="#0e151c" stroke-width="2" opacity="0.4" />
  <line x1="450" y1="205" x2="450" y2="520" stroke="#0e151c" stroke-width="2" opacity="0.4" />
  <line x1="490" y1="205" x2="490" y2="520" stroke="#0e151c" stroke-width="2" opacity="0.4" />
  <ellipse cx="450" cy="230" rx="70" ry="25" fill="none" stroke="#212d38" stroke-width="2" />
  <ellipse cx="450" cy="280" rx="70" ry="25" fill="none" stroke="#212d38" stroke-width="2" />
  <rect x="50" y="380" width="500" height="220" fill="url(#wallGrad2)" rx="12" stroke="#25323e" stroke-width="2" />
  <rect x="90" y="440" width="40" height="70" fill="#0b131a" rx="4" />
  <rect x="150" y="440" width="40" height="70" fill="#0b131a" rx="4" />
  <rect x="210" y="440" width="40" height="70" fill="#0b131a" rx="4" />
  <rect width="600" height="600" fill="url(#overlay)" />
</svg>`;

const fluidSvg = `<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="fluidBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#013147" />
      <stop offset="50%" stop-color="#004b5c" />
      <stop offset="100%" stop-color="#087477" />
    </linearGradient>
    <linearGradient id="waveGrad1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#72bda4" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#087477" stop-opacity="0.2" />
    </linearGradient>
    <linearGradient id="waveGrad2" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d4c292" stop-opacity="0.6" />
      <stop offset="100%" stop-color="#d98c00" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect width="600" height="300" fill="url(#fluidBg)" />
  <path d="M 0 100 Q 150 50 300 150 T 600 120 L 600 300 L 0 300 Z" fill="url(#waveGrad1)" />
  <path d="M 0 180 Q 200 280 400 140 T 600 220 L 600 300 L 0 300 Z" fill="#004b5c" opacity="0.5" />
  <path d="M 100 0 Q 250 150 400 50 T 600 100 L 600 0 Z" fill="url(#waveGrad2)" />
  <circle cx="450" cy="120" r="40" fill="none" stroke="#d4c292" stroke-width="4" opacity="0.7" />
  <circle cx="470" cy="110" r="25" fill="none" stroke="#72bda4" stroke-width="2" opacity="0.5" />
  <circle cx="80" cy="70" r="8" fill="#72bda4" opacity="0.6" />
  <circle cx="150" cy="180" r="12" fill="#d4c292" opacity="0.5" />
  <circle cx="280" cy="90" r="6" fill="#ffffff" opacity="0.8" />
  <circle cx="340" cy="220" r="14" fill="#72bda4" opacity="0.4" />
  <circle cx="520" cy="240" r="10" fill="#ffffff" opacity="0.6" />
</svg>`;

const avatarSvg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    <linearGradient id="avatarBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#141b25" />
      <stop offset="100%" stop-color="#0a0f18" />
    </linearGradient>
  </defs>
  <circle cx="50" cy="50" r="50" fill="url(#avatarBg)" />
  <circle cx="50" cy="40" r="18" fill="#d4af9c" />
  <path d="M 32 36 Q 50 18 68 36 Q 66 26 50 24 Q 34 26 32 36" fill="#141211" />
  <rect x="36" y="36" width="12" height="8" rx="2" fill="none" stroke="#141211" stroke-width="2" />
  <rect x="52" y="36" width="12" height="8" rx="2" fill="none" stroke="#141211" stroke-width="2" />
  <line x1="48" y1="40" x2="52" y2="40" stroke="#141211" stroke-width="2" />
  <circle cx="42" cy="40" r="1.5" fill="#141211" />
  <circle cx="58" cy="40" r="1.5" fill="#141211" />
  <path d="M 46 48 Q 50 51 54 48" fill="none" stroke="#141211" stroke-width="1.5" />
  <rect x="46" y="55" width="8" height="10" fill="#d4af9c" />
  <path d="M 25 78 C 30 65 42 63 46 64 L 54 64 C 58 63 70 65 75 78 Z" fill="#0a0f18" />
  <path d="M 46 64 L 50 78 L 54 64 Z" fill="#d4af9c" />
  <path d="M 35 78 L 50 68 L 65 78 Z" fill="#141b25" />
  <path d="M 44 65 L 50 74 L 56 65" fill="none" stroke="#ffffff" stroke-width="1.5" />
</svg>`;

// ─── Rest of Mock Data ──────────────────────────────────────────────────────

const stats = [
  { label: "Articles Read",  value: "128",  delta: "+12 this week",  up: true  },
  { label: "Saved",          value: "34",   delta: "+5 this week",   up: true  },
  { label: "Following",      value: "19",   delta: "—",              up: null  },
  { label: "Streak",         value: "7d",   delta: "Keep it up!",    up: true  },
];

// ─── Dashboard Component ───────────────────────────────────────────────────

const Dashboard = () => {
  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-12">
      
      {/* ─── TRENDING NOW SECTION ─── */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
            Trending Now
          </h1>
          <button className="flex items-center gap-1 text-xs font-bold tracking-wider text-yellow-500 hover:text-yellow-400 transition-colors uppercase group">
            View All
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT FEATURED CARD */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden border border-zinc-800 bg-[#0c0c0e] group cursor-pointer flex flex-col justify-end aspect-square md:aspect-video lg:aspect-auto lg:h-[480px] w-full">
            {/* Background Image using enhanced Image component */}
            <div className="absolute inset-0 z-0 w-full h-full">
              <Image 
                src={brutalistSvg} 
                alt="Brutalist Architecture" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                wrapperClassName="w-full h-full"
              />
            </div>

            {/* Content overlay */}
            <div className="relative z-10 p-6 md:p-8 flex flex-col justify-end h-full">
              {/* Category pill */}
              <div className="inline-flex px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-extrabold tracking-widest uppercase mb-4 w-max">
                Architecture
              </div>
              
              {/* Title */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight mb-6 max-w-xl group-hover:text-yellow-500/90 transition-colors duration-200">
                The Brutalist Revival in Modern Urban Landscapes
              </h2>

              {/* Author Footer */}
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full border border-zinc-800 overflow-hidden bg-zinc-900 shrink-0">
                  <Image src={avatarSvg} alt="Elias Thorne" className="w-full h-full" wrapperClassName="w-full h-full" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Elias Thorne</p>
                  <p className="text-xs text-zinc-400 font-medium">8 min read &bull; 2 hours ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN STACK */}
          <div className="flex flex-col gap-6 lg:h-[480px] lg:justify-between">
            
            {/* RIGHT TOP CARD (Fluid Dynamics) */}
            <div className="rounded-3xl border border-zinc-800 bg-[#161619] overflow-hidden flex flex-col group cursor-pointer lg:h-[228px] min-h-0">
              {/* Image cover header */}
              <div className="w-full aspect-[21/9] lg:h-[105px] overflow-hidden shrink-0 border-b border-zinc-800">
                <Image 
                  src={fluidSvg} 
                  alt="Fluid Dynamics" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  wrapperClassName="w-full h-full"
                />
              </div>

              {/* Content body */}
              <div className="p-4 flex-1 flex flex-col justify-between min-h-0">
                <div>
                  <p className="text-[10px] font-extrabold tracking-widest text-yellow-500 uppercase mb-1">
                    Design
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-snug tracking-tight mb-2 group-hover:text-yellow-500/90 transition-colors line-clamp-2">
                    Fluid Dynamics: The New Language of Digital Art
                  </h3>
                </div>
                <p className="text-[11px] text-zinc-400 font-medium">
                  By Sarah Lin &bull; 5 min read
                </p>
              </div>
            </div>

            {/* RIGHT BOTTOM CARD (Opinion Quote) */}
            <div className="rounded-3xl border border-zinc-800 bg-[#161619] overflow-hidden flex flex-col p-5 justify-between relative group cursor-pointer lg:h-[228px] min-h-0">
              <div>
                <p className="text-[10px] font-extrabold tracking-widest text-yellow-500 uppercase mb-2">
                  Opinion
                </p>
                <h3 className="text-base sm:text-lg font-medium text-zinc-100 leading-relaxed tracking-wide italic">
                  "Silence is the most powerful frequency in a noisy digital age."
                </h3>
              </div>

              <div className="flex items-center justify-between mt-3">
                <span className="text-xs font-semibold text-zinc-400">
                  — Marcus Reed
                </span>
                
                {/* Bookmark Button */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="w-8.5 h-8.5 rounded-full bg-zinc-950/70 border border-zinc-800/80 hover:bg-zinc-800 hover:text-white hover:scale-105 text-zinc-400 transition-all flex items-center justify-center shrink-0"
                >
                  <Bookmark size={14} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* ─── STATS SECTION ─── */}
      <div className="space-y-4 pt-4 border-t border-zinc-850">
        <h2 className="text-lg font-bold text-zinc-300 tracking-tight">Your Activity</h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-5 space-y-2 hover:border-zinc-700 transition-all duration-200"
            >
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
                {s.label}
              </p>
              <p className="text-3xl font-black text-white tracking-tight tabular-nums">
                {s.value}
              </p>
              <p
                className={[
                  "text-xs font-semibold",
                  s.up === true  ? "text-emerald-500" :
                  s.up === false ? "text-red-500"     : "text-zinc-500",
                ].join(" ")}
              >
                {s.delta}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── QUICK ACTIONS SECTION ─── */}
      <div className="space-y-4 pt-4 border-t border-zinc-850">
        <h2 className="text-lg font-bold text-zinc-300 tracking-tight">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "New Entry",      desc: "Start writing a new draft",  color: "text-yellow-500",   bg: "bg-yellow-500/5 hover:bg-yellow-500/10 border-yellow-500/10 hover:border-yellow-500/20" },
            { label: "Browse Archive", desc: "Explore past publications",  color: "text-blue-400",     bg: "bg-blue-500/5 hover:bg-blue-500/10 border-blue-500/10 hover:border-blue-500/20" },
            { label: "Discover",       desc: "Find curated reads today",   color: "text-violet-400",   bg: "bg-violet-500/5 hover:bg-violet-500/10 border-violet-500/10 hover:border-violet-500/20" },
          ].map((action) => (
            <button
              key={action.label}
              className={[
                "rounded-2xl border p-5 text-left transition-all duration-350 cursor-pointer hover:-translate-y-0.5",
                action.bg,
              ].join(" ")}
            >
              <p className={["text-base font-bold tracking-tight", action.color].join(" ")}>
                {action.label}
              </p>
              <p className="text-xs text-zinc-400 mt-1 font-medium leading-normal">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
