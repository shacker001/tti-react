const GALLERY_ITEMS = [
  { emoji: "🏛️", label: "Main Campus Building" },
  { emoji: "💻", label: "Computer Lab" },
  { emoji: "⚡", label: "Electronics Workshop" },
  { emoji: "🎓", label: "Graduation Day 2024" },
  { emoji: "🔧", label: "Automotive Workshop" },
];

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="section-header">
        <div className="section-tag">Campus Life</div>
        <h2>Gallery</h2>
        <p>
          A glimpse into our campus, facilities, events, and student life at TTI.
        </p>
      </div>

      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item) => (
          <div key={item.label} className="gallery-item">
            <div className="gallery-bg">{item.emoji}</div>
            <div className="gallery-label">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
