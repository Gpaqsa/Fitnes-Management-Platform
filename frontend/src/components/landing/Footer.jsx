import { Link } from "react-router-dom";
import {
  FiGithub,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiTwitter,
} from "react-icons/fi";
import { GiWeightLiftingUp } from "react-icons/gi";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Statistics", href: "#statistics" },
    { label: "About", href: "#about" },
  ],
  account: [
    { label: "Sign In", to: "/login" },
    { label: "Register", to: "/register" },
    { label: "Start Free Trial", to: "/register" },
  ],
};

const socialLinks = [
  { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
  { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FiGithub, href: "https://github.com", label: "GitHub" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="group inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 transition group-hover:bg-primary/20">
                <GiWeightLiftingUp className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Fit<span className="text-primary">Forge</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">
              The all-in-one fitness platform for athletes who demand more from
              their training, nutrition, and progress tracking.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Product
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-500 transition hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Account
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.account.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-zinc-500 transition hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Contact
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-2 text-sm text-zinc-500">
                  <FiMail className="h-4 w-4 shrink-0 text-primary" />
                  support@fitforge.com
                </li>
                <li className="flex items-start gap-2 text-sm text-zinc-500">
                  <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  San Francisco, CA
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-600">
            &copy; {year} FitForge. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-600">
            <a href="#" className="transition hover:text-zinc-400">
              Privacy Policy
            </a>
            <a href="#" className="transition hover:text-zinc-400">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
