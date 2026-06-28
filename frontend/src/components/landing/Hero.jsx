import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay, FiTrendingUp, FiActivity, FiTarget } from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";

const quickStats = [
  { label: "Active Members", value: "12K+" },
  { label: "Workouts Logged", value: "2.4M" },
  { label: "Avg. Goal Hit Rate", value: "94%" },
];

function Hero({ userProfile, isAuthenticated }) {
  const goalLabel =
    userProfile?.goal === "lose"
      ? "weight-loss"
      : userProfile?.goal === "gain"
        ? "muscle-gain"
        : "maintenance";

  const headline = isAuthenticated
    ? `Welcome back, ${userProfile?.username || "athlete"}`
    : "Forge your best self with smarter training";

  const subtext = isAuthenticated
    ? `Your ${goalLabel} plan is ready, and your experience is tailored to your profile.`
    : "Track workouts, nail your nutrition, crush your goals, and unlock powerful analytics — all in one premium fitness experience built for serious athletes.";

  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <ScrollReveal>
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <div className="absolute -top-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
          <div className="absolute top-1/2 right-0 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              All-in-one fitness platform
            </span>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {headline
                .split(" ")
                .slice(0, isAuthenticated ? 2 : 7)
                .join(" ")}{" "}
              {isAuthenticated ? (
                ""
              ) : (
                <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                  smarter training
                </span>
              )}
            </h1>

            {isAuthenticated ? (
              <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
                {subtext}
              </p>
            ) : (
              <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
                Track workouts, nail your nutrition, crush your goals, and
                unlock powerful analytics — all in one premium fitness
                experience built for serious athletes.
              </p>
            )}

            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                to={isAuthenticated ? "/" : "/register"}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-primary-light hover:shadow-xl hover:shadow-primary/30"
              >
                {isAuthenticated ? "View your plan" : "Start Free Trial"}
                <FiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-primary/30 hover:bg-white/10"
              >
                <FiPlay className="h-4 w-4 text-primary" />
                Explore Features
              </a>
            </div>

            <div className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/5 pt-8 sm:gap-6">
              {quickStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-primary/5 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-sm sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Today&apos;s Overview
                  </p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    Upper Body Strength
                  </p>
                </div>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  On Track
                </span>
              </div>

              <div className="mb-6 grid grid-cols-3 gap-3">
                {[
                  {
                    icon: FiActivity,
                    label: "Calories",
                    value: "486",
                    unit: "kcal",
                  },
                  {
                    icon: FiTrendingUp,
                    label: "Volume",
                    value: "8.2",
                    unit: "tons",
                  },
                  {
                    icon: FiTarget,
                    label: "Goals",
                    value: "3/4",
                    unit: "done",
                  },
                ].map(({ icon: Icon, label, value, unit }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/5 bg-zinc-950/60 p-3"
                  >
                    <Icon className="mb-2 h-4 w-4 text-primary" />
                    <p className="text-lg font-bold text-white">
                      {value}
                      <span className="ml-0.5 text-xs font-normal text-zinc-500">
                        {unit}
                      </span>
                    </p>
                    <p className="text-xs text-zinc-500">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Weekly Progress</span>
                  <span className="font-semibold text-primary">78%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-primary-dark to-primary-light" />
                </div>
              </div>

              <div className="flex items-end justify-between gap-2">
                {[
                  { day: "M", height: "40%" },
                  { day: "T", height: "65%" },
                  { day: "W", height: "50%" },
                  { day: "T", height: "80%" },
                  { day: "F", height: "95%", active: true },
                  { day: "S", height: "30%" },
                  { day: "S", height: "20%" },
                ].map((bar, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex h-24 w-full items-end">
                      <div
                        className={`w-full rounded-t-md transition-all ${
                          bar.active
                            ? "bg-gradient-to-t from-primary-dark to-primary-light shadow-lg shadow-primary/20"
                            : "bg-zinc-700/60"
                        }`}
                        style={{ height: bar.height }}
                      />
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        bar.active ? "text-primary" : "text-zinc-600"
                      }`}
                    >
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                  12
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    12-day workout streak
                  </p>
                  <p className="text-xs text-zinc-500">
                    Keep going — you&apos;re in the top 5% of members
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 hidden rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 shadow-xl sm:block">
              <p className="text-2xl font-bold text-primary">+24%</p>
              <p className="text-xs text-zinc-500">Strength gain this month</p>
            </div>

            <div className="absolute -right-4 -top-4 hidden rounded-xl border border-white/10 bg-zinc-900 px-4 py-3 shadow-xl sm:block">
              <p className="text-sm font-semibold text-white">PR Unlocked</p>
              <p className="text-xs text-zinc-500">Bench Press · 100 kg</p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Hero;
