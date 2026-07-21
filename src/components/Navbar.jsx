import { useEffect, useState } from "react";
import logoSrc from "../assets/Ironcore.png";

const navItems = [
  { label: "Programs", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Results", href: "#testimonials" },
  { label: "Contact", href: "#footer" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const storedTheme = window.localStorage.getItem("theme");
    if (storedTheme) return storedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.body.dataset.theme = theme;
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a className="logo" href="#">
          <img
            className="logo-mark"
            src={logoSrc}
            alt="IronCore Gym logo"
          />
          <div>
            <strong>IRONCORE</strong>
            <span>Elite Fitness</span>
          </div>
        </a>

        <nav>
          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#footer" className="btn-secondary">
          Book a Visit
        </a>

        <button
          className="theme-toggle"
          type="button"
          aria-label="Toggle light and dark mode"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <span className="theme-icon" aria-hidden="true">
            {theme === "dark" ? "??" : "??"}
          </span>
          <span className="theme-label">
            {theme === "dark" ? "Switch to light" : "Switch to dark"}
          </span>
        </button>

        <button
          className="menu-toggle"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
