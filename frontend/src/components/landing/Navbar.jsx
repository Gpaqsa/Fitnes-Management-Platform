import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { GiWeightLiftingUp } from "react-icons/gi";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Statistics", href: "#statistics" },
  { label: "About", href: "#about" },
];

function Navbar({ userProfile, isAuthenticated }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const getInitials = (name = "") => {
    const parts = name.split(" ").filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    window.location.href = "/";
  };

  const handleLogoClick = (event) => {
    event.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSectionClick = (event, href) => {
    event.preventDefault();
    const sectionId = href.replace("#", "");
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.hash = href;
    }

    closeMenu();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-zinc-950/90 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5"
          onClick={handleLogoClick}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 transition group-hover:bg-primary/20">
            <GiWeightLiftingUp className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Fit<span className="text-primary">Forge</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition hover:text-primary"
                onClick={(event) => handleSectionClick(event, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
                  {getInitials(userProfile?.username || "")}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-white">
                    {userProfile?.username || "Member"}
                  </p>
                  <p className="text-xs text-zinc-500">Ready to train</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:text-white"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>
      </nav>

      <div
        className={`fixed inset-0 top-18 z-40 bg-zinc-950/95 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
        aria-hidden={!isOpen}
      />

      <div
        className={`absolute left-0 right-0 top-full z-50 border-b border-white/5 bg-zinc-950/98 backdrop-blur-md transition-all duration-300 md:hidden ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-4 py-3 text-base font-medium text-zinc-300 transition hover:bg-white/5 hover:text-primary"
                onClick={(event) => handleSectionClick(event, link.href)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 border-t border-white/5 px-6 py-4">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold text-primary">
                  {getInitials(userProfile?.username || "")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {userProfile?.username || "Member"}
                  </p>
                  <p className="text-xs text-zinc-500">
                    Personalized experience
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  handleLogout();
                }}
                className="rounded-lg px-4 py-3 text-center text-sm font-medium text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-3 text-center text-sm font-medium text-zinc-300 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white"
                onClick={closeMenu}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-primary-light"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
