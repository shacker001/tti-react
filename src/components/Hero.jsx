const STATS = [
  { value: "2,400+", label: "Graduates" },
  { value: "18", label: "Programmes" },
  { value: "95%", label: "Employment Rate" },
  { value: "12+", label: "Years of Excellence" },
];

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-pattern" />
      <div className="hero-accent" />

      <div className="hero-content">
        <div className="hero-badge">★ Accredited &amp; Recognised Institute</div>
        <h1>
          Empowering Careers Through{" "}
          <em>Technical Excellence</em>
        </h1>
        <p className="hero-subtitle">
          Join thousands of graduates who have transformed their futures with
          industry-relevant skills, hands-on training, and a community built for
          success.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => scrollTo("#courses")}>
            Explore Programmes →
          </button>
          <button className="btn-outline" onClick={() => scrollTo("#admissions")}>
            Apply Now
          </button>
        </div>
      </div>

      <div className="hero-stats">
        {STATS.map((s) => (
          <div key={s.label} className="stat-item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
