import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Aakif Ahamed home">
        <span className="brand-mark">A.</span>
        <span>Aakif Ahamed</span>
      </a>

      <button
        className="mobile-menu"
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="primary-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav
        id="primary-navigation"
        className={open ? "nav-links open" : "nav-links"}
        aria-label="Primary navigation"
      >
        {links.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <a className="nav-cv" href="/Aakif-Ahamed-CV.pdf" target="_blank" rel="noreferrer">
        <Download size={16} />
        Download Resume
      </a>
    </header>
  );
}
