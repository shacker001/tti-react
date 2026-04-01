const NEWS_ITEMS = [
  {
    tag: "📅 Event",
    title: "Open Day — Come Tour Our Campus",
    text: "Prospective students and parents are invited to tour our state-of-the-art facilities and meet our faculty.",
    date: "April 12, 2025",
  },
  {
    tag: "📣 Announcement",
    title: "New Intake: September 2025 Applications Open",
    text: "Applications for the September 2025 intake are now officially open. Early applications are encouraged.",
    date: "April 1, 2025",
  },
  {
    tag: "🎓 Graduation",
    title: "Class of 2024 Graduation Ceremony Highlights",
    text: "Over 320 students graduated across 14 programmes in our annual ceremony held at the main auditorium.",
    date: "March 5, 2025",
  },
];

export default function News() {
  return (
    <section className="news" id="news">
      <div className="section-header">
        <div className="section-tag">Stay Informed</div>
        <h2>News &amp; Events</h2>
        <p>
          The latest announcements, achievements, and upcoming activities from
          our institute community.
        </p>
      </div>

      <div className="news-grid">
        {/* Featured story */}
        <div className="news-featured">
          <div className="news-featured-bg" />
          <div className="news-featured-tag">🏆 Achievement</div>
          <h3>TTI Ranked Among Top 10 Technical Institutes in the Region</h3>
          <p>
            The institute has been recognised for outstanding outcomes in
            technical education and graduate employment rates, placing in the
            regional top 10 for the third consecutive year.
          </p>
          <div className="news-featured-date">March 15, 2025</div>
        </div>

        {/* Side news list */}
        <div className="news-list">
          {NEWS_ITEMS.map((item) => (
            <div key={item.title} className="news-item">
              <div className="news-item-tag">{item.tag}</div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
              <div className="news-item-date">{item.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
