// ─── Mock data ─────────────────────────────────────────────────────────────

const stats = [
  { label: "Articles Read",  value: "128",  delta: "+12 this week",  up: true  },
  { label: "Saved",          value: "34",   delta: "+5 this week",   up: true  },
  { label: "Following",      value: "19",   delta: "—",              up: null  },
  { label: "Streak",         value: "7d",   delta: "Keep it up!",    up: true  },
];

const recentArticles = [
  {
    id: 1,
    title: "The Architecture of Silence",
    author: "M. Vane",
    tag: "Philosophy",
    time: "2h ago",
    read: "5 min",
  },
  {
    id: 2,
    title: "Obsidian Cartography",
    author: "J. Harlow",
    tag: "Essay",
    time: "Yesterday",
    read: "8 min",
  },
  {
    id: 3,
    title: "Letters on Modernity",
    author: "R. Ashford",
    tag: "Culture",
    time: "2d ago",
    read: "12 min",
  },
  {
    id: 4,
    title: "The Unreliable Narrator",
    author: "C. Duskmore",
    tag: "Literature",
    time: "3d ago",
    read: "6 min",
  },
];

const tagColors: Record<string, string> = {
  Philosophy: "bg-violet-500/15 text-violet-400",
  Essay:      "bg-blue-500/15 text-blue-400",
  Culture:    "bg-amber-500/15 text-amber-400",
  Literature: "bg-emerald-500/15 text-emerald-400",
};

// ─── Dashboard ─────────────────────────────────────────────────────────────

const Dashboard = () => {
  return (
    <div className="p-5 md:p-8 max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <div className="space-y-1">
        <p className="text-zinc-500 text-sm">Good evening,</p>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Welcome back, <span className="text-primary">Reader.</span>
        </h1>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-card/60 p-4 md:p-5 space-y-2 hover:border-zinc-600 transition-colors duration-200"
          >
            <p className="text-zinc-500 text-xs font-medium uppercase tracking-widest">
              {s.label}
            </p>
            <p className="text-2xl md:text-3xl font-bold text-white tabular-nums">
              {s.value}
            </p>
            <p
              className={[
                "text-xs font-medium",
                s.up === true  ? "text-emerald-400" :
                s.up === false ? "text-red-400"     : "text-zinc-500",
              ].join(" ")}
            >
              {s.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Recent articles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">Recent Articles</h2>
          <button className="text-xs text-zinc-500 hover:text-primary transition-colors duration-200">
            View all →
          </button>
        </div>

        <div className="space-y-2">
          {recentArticles.map((a) => (
            <div
              key={a.id}
              className="flex items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card/40 px-4 py-3.5 hover:bg-card/80 hover:border-zinc-600 transition-all duration-200 cursor-pointer group"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-medium text-white group-hover:text-primary transition-colors duration-200 truncate">
                  {a.title}
                </p>
                <p className="text-xs text-zinc-500">
                  {a.author} · {a.time}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className={[
                    "hidden sm:inline-flex text-xs font-medium px-2.5 py-0.5 rounded-full",
                    tagColors[a.tag] ?? "bg-zinc-700/40 text-zinc-400",
                  ].join(" ")}
                >
                  {a.tag}
                </span>
                <span className="text-xs text-zinc-600 hidden sm:block">{a.read}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-zinc-600 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200"
                >
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-white">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "New Entry",     desc: "Start writing",           color: "text-primary",      bg: "bg-primary/10 hover:bg-primary/20" },
            { label: "Browse Archive", desc: "Explore past work",      color: "text-blue-400",     bg: "bg-blue-500/10 hover:bg-blue-500/20" },
            { label: "Discover",      desc: "Find curated reads",      color: "text-violet-400",   bg: "bg-violet-500/10 hover:bg-violet-500/20" },
          ].map((action) => (
            <button
              key={action.label}
              className={[
                "rounded-2xl border border-border px-4 py-4 text-left transition-all duration-200 hover:border-zinc-600",
                action.bg,
              ].join(" ")}
            >
              <p className={["text-sm font-semibold", action.color].join(" ")}>
                {action.label}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">{action.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
