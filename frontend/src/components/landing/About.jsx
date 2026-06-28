import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiAward,
  FiHeart,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import ScrollReveal from "../common/ScrollReveal";

const values = [
  {
    icon: FiHeart,
    title: "Built for passion",
    description:
      "Created by athletes who understand the grind — every feature solves a real training problem.",
  },
  {
    icon: FiShield,
    title: "Privacy first",
    description:
      "Your health data stays yours. Enterprise-grade encryption with zero third-party selling.",
  },
  {
    icon: FiAward,
    title: "Proven results",
    description:
      "Members hit their goals 3× faster on average compared to unstructured training alone.",
  },
  {
    icon: FiUsers,
    title: "Community driven",
    description:
      "Join thousands of lifters, runners, and coaches sharing progress and pushing each other forward.",
  },
];

function About({ userProfile, isAuthenticated }) {
  const goalLabel =
    userProfile?.goal === "lose"
      ? "weight-loss"
      : userProfile?.goal === "gain"
        ? "muscle-building"
        : "performance";

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute bottom-0 right-0 h-[350px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal direction="left">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                About FitForge
              </span>
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {isAuthenticated && userProfile
                  ? `${userProfile.username} can ${goalLabel} with clarity`
                  : "Redefining how athletes"}{" "}
                {isAuthenticated && userProfile ? (
                  ""
                ) : (
                  <span className="text-primary">train and grow</span>
                )}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
                {isAuthenticated && userProfile
                  ? `Your profile is shaping a focused plan around your age, weight, and goal so your journey feels personal from day one.`
                  : "FitForge was born from a simple idea: fitness tools should be as disciplined as the people using them. We combined workout science, nutrition intelligence, and performance analytics into one seamless platform — no more juggling five different apps."}
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Whether you&apos;re a weekend warrior chasing your first 5K or a
                competitive powerlifter peaking for meet day, FitForge adapts to
                your journey and keeps you accountable every step of the way.
              </p>

              <Link
                to="/register"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25"
              >
                Join the movement
                <FiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-8 sm:p-10">
                <blockquote className="relative">
                  <span
                    className="absolute -top-2 left-0 text-6xl font-serif leading-none text-primary/30"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="relative pl-6 text-lg font-medium leading-relaxed text-white sm:text-xl">
                    FitForge didn&apos;t just organize my training — it
                    transformed how I think about recovery, nutrition, and
                    long-term progress.
                  </p>
                  <footer className="mt-6 flex items-center gap-4 pl-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-sm font-bold text-zinc-950">
                      MK
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Giorgi Paksashvili
                      </p>
                      <p className="text-xs text-zinc-500">
                        CrossFit Coach · 8-year member
                      </p>
                    </div>
                  </footer>
                </blockquote>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/5 pt-8">
                  <div>
                    <p className="text-2xl font-bold text-primary">2019</p>
                    <p className="mt-1 text-xs text-zinc-500">Founded</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">50+</p>
                    <p className="mt-1 text-xs text-zinc-500">Countries</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">4.9★</p>
                    <p className="mt-1 text-xs text-zinc-500">App rating</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">24/7</p>
                    <p className="mt-1 text-xs text-zinc-500">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <ScrollReveal key={value.title} delay={index * 0.06}>
              <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-6 transition hover:border-primary/20 hover:bg-zinc-900/60">
                <value.icon className="mb-4 h-5 w-5 text-primary" />
                <h3 className="text-sm font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  {value.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
