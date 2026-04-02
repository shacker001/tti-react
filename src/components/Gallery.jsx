import { useGallery } from "../api";

const FALLBACK_EMOJIS = ["🏛️", "💻", "⚡", "🎓", "🔧"];

export default function Gallery() {
  const { data, loading, error } = useGallery();
  const images = data?.results ?? data ?? [];

  return (
    <section id="gallery">
      <div className="section-header">
        <div className="section-tag">Campus Life</div>
        <h2>Gallery</h2>
        <p>
          A glimpse into our campus, facilities, events, and student life at TTI.
        </p>
      </div>

      {error && (
        <div style={{ padding: "16px", color: "#a32d2d", background: "#fcebeb", borderRadius: "var(--radius)", marginBottom: "24px" }}>
          Could not load gallery images.
        </div>
      )}

      <div className="gallery-grid">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="gallery-item" style={{ opacity: 0.4 }}>
                <div className="gallery-bg" style={{ background: "#d8d4cc" }} />
              </div>
            ))
          : images.length > 0
          ? images.map((img, i) => (
              <div key={img.id} className="gallery-item">
                {img.image_url ? (
                  <img
                    src={img.image_url}
                    alt={img.alt_text || img.label}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <div className="gallery-bg">{FALLBACK_EMOJIS[i % FALLBACK_EMOJIS.length]}</div>
                )}
                <div className="gallery-label">{img.label}</div>
              </div>
            ))
          : /* Fallback placeholders if no images uploaded yet */
            [
              { emoji: "🏛️", label: "Main Campus Building" },
              { emoji: "💻", label: "Computer Lab" },
              { emoji: "⚡", label: "Electronics Workshop" },
              { emoji: "🎓", label: "Graduation Day 2024" },
              { emoji: "🔧", label: "Automotive Workshop" },
            ].map((item) => (
              <div key={item.label} className="gallery-item">
                <div className="gallery-bg">{item.emoji}</div>
                <div className="gallery-label">{item.label}</div>
              </div>
            ))}
      </div>
    </section>
  );
}
