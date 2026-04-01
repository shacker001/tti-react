const MVV = [
  {
    icon: "🎯",
    title: "Mission",
    text: "To provide accessible, quality technical education that transforms lives and communities.",
  },
  {
    icon: "🔭",
    title: "Vision",
    text: "To be the region's most respected institute for technical and vocational excellence.",
  },
  {
    icon: "💎",
    title: "Values",
    text: "Integrity, innovation, inclusivity, and industry relevance in everything we do.",
  },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-grid">
        {/* Visual card */}
        <div className="about-visual">
          <div className="about-visual-pattern" />
          <div className="about-badges">
            <span className="about-badge">Est. 2012</span>
            <span className="about-badge">Govt. Recognised</span>
          </div>
          <div className="about-visual-text">
            <p className="about-visual-quote">
              "Skills are the currency of the modern economy — we forge
              professionals who lead."
            </p>
            <p className="about-visual-author">
              — Principal, Technical Training Institute
            </p>
          </div>
        </div>

        {/* Text content */}
        <div className="about-content">
          <div className="section-tag">Who We Are</div>
          <h2>Building Futures, One Skill at a Time</h2>
          <p>
            The Technical Training Institute (TTI) is a leading centre of
            excellence in skills development, offering industry-aligned programmes
            that prepare graduates for real-world challenges.
          </p>
          <p>
            Since our founding, we have partnered with industry leaders to deliver
            practical, career-focused education that bridges the gap between the
            classroom and the workplace.
          </p>

          <div className="mvv-grid">
            {MVV.map((item) => (
              <div key={item.title} className="mvv-card">
                <div className="mvv-card-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
