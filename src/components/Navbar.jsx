import { useState } from "react";

const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Admissions", href: "#admissions" },
  { label: "News", href: "#news" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <a href="#" className="nav-logo" onClick={(e) => handleNav(e, "#")}>
        <div className="nav-logo-icon">T</div>
        <div className="nav-logo-text">
          <strong>TTI</strong>
          <span>Technical Training Institute</span>
        </div>
      </a>

      <ul className={`nav-links${open ? " open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={(e) => handleNav(e, link.href)}>
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a href="#admissions" className="cta" onClick={(e) => handleNav(e, "#admissions")}>
            Apply Now
          </a>
        </li>
      </ul>

      <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
