import { FiBarChart2, FiClock, FiGlobe, FiTrendingUp } from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";

const stats = [
  {
    icon: FiTrendingUp,
    value: "2.4M+",
    label: "Workouts Completed",
    detail: "Logged across all member programs",
  },
  {
    icon: FiGlobe,
    value: "50+",
    label: "Countries Worldwide",
    detail: "Athletes training on every continent",
  },
  {
    icon: FiBarChart2,
    value: "94%",
    label: "Goal Completion Rate",
    detail: "Members hitting their monthly targets",
  },
  {
    icon: FiClock,
    value: "18 min",
    label: "Avg. Daily Engagement",
    detail: "Time members spend tracking progress",
  },
];

function Statistics({ userProfile, isAuthenticated }) {
  const goalLabel =
    userProfile?.goal === "lose"
      ? "lose weight"
      : userProfile?.goal === "gain"
        ? "gain muscle"
        : "maintain balance";

  return (
    <section id="statistics" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-px w-full max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <FiBarChart2 className="h-3.5 w-3.5" />
              Statistics
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Numbers that speak{" "}
              <span className="text-primary">for themselves</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Real impact from a global community of athletes committed to
              becoming their best.
            </p>
          </div>
        </ScrollReveal>

        {isAuthenticated && userProfile && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-zinc-900/80 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Personal snapshot
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  {userProfile.username} is building a plan to {goalLabel}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  Your profile is driving a more relevant experience with
                  tailored goals, a fresh overview, and a pace that matches your
                  body and lifestyle.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3">
                  <p className="text-xs text-zinc-500">Age</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {userProfile.age}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3">
                  <p className="text-xs text-zinc-500">Weight</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {userProfile.weight} kg
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3">
                  <p className="text-xs text-zinc-500">Height</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {userProfile.height} cm
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-6 text-center transition hover:border-primary/30 hover:bg-zinc-900/80 sm:p-8">
                <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition group-hover:bg-primary/20">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-zinc-200">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {stat.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 p-8 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Platform growth over the last 12 months
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Member sign-ups, workout volume, and goal completions have all
                  climbed steadily — proof that structured training wins.
                </p>
              </div>

              <div className="flex items-end justify-between gap-2 sm:gap-3">
                {[
                  { month: "Jan", pct: 35 },
                  { month: "Mar", pct: 48 },
                  { month: "May", pct: 55 },
                  { month: "Jul", pct: 68 },
                  { month: "Sep", pct: 78 },
                  { month: "Nov", pct: 92 },
                ].map((bar) => (
                  <div
                    key={bar.month}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex h-28 w-full items-end sm:h-32">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-primary-dark to-primary-light opacity-80 transition hover:opacity-100"
                        style={{ height: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-zinc-500 sm:text-xs">
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Statistics;
