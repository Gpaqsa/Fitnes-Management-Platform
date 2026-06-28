import {
  FiActivity,
  FiPieChart,
  FiTarget,
  FiZap,
} from "react-icons/fi";
import { LuSalad } from "react-icons/lu";
import ScrollReveal from "../common/ScrollReveal";

const features = [
  {
    icon: FiActivity,
    title: "Workout",
    description:
      "Build custom routines, log sets and reps in real time, and follow progressive overload plans tailored to your level.",
    highlights: ["Custom programs", "Rest timers", "Exercise library"],
  },
  {
    icon: LuSalad,
    title: "Nutrition",
    description:
      "Track macros, plan meals, and stay fueled with smart calorie targets that adapt to your training intensity.",
    highlights: ["Macro tracking", "Meal plans", "Hydration goals"],
  },
  {
    icon: FiTarget,
    title: "Goals",
    description:
      "Set measurable targets for strength, weight, or endurance — then watch your progress with milestone celebrations.",
    highlights: ["SMART goals", "Weekly check-ins", "Streak rewards"],
  },
  {
    icon: FiPieChart,
    title: "Analytics",
    description:
      "Visualize trends across every metric. Spot plateaus early and make data-driven decisions to keep improving.",
    highlights: ["Progress charts", "Body composition", "Export reports"],
  },
];

function Features({ userProfile, isAuthenticated }) {
  const goalLabel =
    userProfile?.goal === "lose"
      ? "weight loss"
      : userProfile?.goal === "gain"
        ? "muscle gain"
        : "maintenance";

  return (
    <section id="features" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <FiZap className="h-3.5 w-3.5" />
              Features
            </span>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isAuthenticated && userProfile
                ? `Built around your ${goalLabel} journey`
                : "Everything you need to"}{" "}
              {isAuthenticated && userProfile ? (
                ""
              ) : (
                <span className="text-primary">level up</span>
              )}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              {isAuthenticated && userProfile
                ? `${userProfile.username} can focus on training, nutrition, and progress with a setup that adapts to their goals.`
                : "Four powerful pillars working together — so you spend less time managing and more time performing."}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 0.08}>
              <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 p-6 transition hover:border-primary/30 hover:bg-zinc-900/80 sm:p-8">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5 transition group-hover:bg-primary/10" />

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition group-hover:bg-primary/20 group-hover:shadow-lg group-hover:shadow-primary/10">
                    <feature.icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {feature.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {feature.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/5 bg-zinc-950/60 px-3 py-1 text-xs font-medium text-zinc-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
