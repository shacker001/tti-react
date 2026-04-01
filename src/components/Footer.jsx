const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Admissions", href: "#admissions" },
  { label: "News & Events", href: "#news" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const PROGRAMMES = [
  { label: "Information Technology", href: "#courses" },
  { label: "Electrical Engineering", href: "#courses" },
  { label: "Business Studies", href: "#courses" },
  { label: "Automotive Mechanics", href: "#courses" },
  { label: "Hospitality", href: "#courses" },
  { label: "Construction", href: "#courses" },
];

const CONTACT_DETAILS = [
  { label: "123 Institute Road, Nairobi", href: "#" },
  { label: "+254 700 000 000", href: "tel:+254700000000" },
  { label: "admissions@tti.ac.ke", href: "mailto:admissions@tti.ac.ke" },
  { label: "Mon–Fri: 8AM – 5PM", href: "#" },
];

const SOCIAL = ["f", "in", "tw", "yt"];

const scrollTo = (e, href) => {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <a href="#" className="nav-logo" onClick={(e) => scrollTo(e, "#home")}>
            <div className="nav-logo-icon">T</div>
            <div className="nav-logo-text">
              <strong>TTI</strong>
              <span>Technical Training Institute</span>
            </div>
          </a>
          <p>
            Providing quality technical education and skills development since
            2012. Building confident, competent professionals for a changing world.
          </p>
          <div className="footer-social">
            {SOCIAL.map((s) => (
              <button key={s} className="social-btn" aria-label={s}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Programmes */}
        <div className="footer-col">
          <h4>Programmes</h4>
          <ul>
            {PROGRAMMES.map((p) => (
              <li key={p.label}>
                <a href={p.href} onClick={(e) => scrollTo(e, p.href)}>
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            {CONTACT_DETAILS.map((c) => (
              <li key={c.label}>
                <a href={c.href}>{c.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Technical Training Institute. All rights reserved.</p>
        <p>
          Developed by <a href="#">PixelPulse Hub</a>
        </p>
      </div>
    </footer>
  );
}
