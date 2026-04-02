import { useNews } from "../api";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-KE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function SkeletonNewsItem() {
  return (
    <div className="news-item" style={{ opacity: 0.5 }}>
      <div style={{ background: "var(--gray-200)", height: 10, borderRadius: 4, width: "30%", marginBottom: 8 }} />
      <div style={{ background: "var(--gray-200)", height: 14, borderRadius: 4, width: "90%", marginBottom: 6 }} />
      <div style={{ background: "var(--gray-200)", height: 12, borderRadius: 4, width: "70%" }} />
    </div>
  );
}

export default function News() {
  const { data, loading, error } = useNews();
  const allPosts   = data?.results ?? data ?? [];
  const featured   = allPosts.find((p) => p.is_featured) || allPosts[0];
  const sidePosts  = allPosts.filter((p) => p !== featured).slice(0, 3);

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

      {error && (
        <div style={{ padding: "16px", color: "#a32d2d", background: "#fcebeb", borderRadius: "var(--radius)", marginBottom: "24px" }}>
          Could not load news. Please check back later.
        </div>
      )}

      <div className="news-grid">
        {/* Featured story */}
        <div className="news-featured">
          <div className="news-featured-bg" />
          {loading ? (
            <>
              <div style={{ background: "rgba(255,255,255,0.1)", height: 12, borderRadius: 4, width: "25%", marginBottom: 12, position: "relative", zIndex: 2 }} />
              <div style={{ background: "rgba(255,255,255,0.1)", height: 20, borderRadius: 4, width: "80%", marginBottom: 10, position: "relative", zIndex: 2 }} />
              <div style={{ background: "rgba(255,255,255,0.07)", height: 14, borderRadius: 4, width: "60%", position: "relative", zIndex: 2 }} />
            </>
          ) : featured ? (
            <>
              <div className="news-featured-tag">{featured.category_label}</div>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <div className="news-featured-date">{formatDate(featured.published_at)}</div>
            </>
          ) : null}
        </div>

        {/* Side news list */}
        <div className="news-list">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <SkeletonNewsItem key={i} />)
            : sidePosts.map((item) => (
                <div key={item.id} className="news-item">
                  <div className="news-item-tag">{item.category_label}</div>
                  <h4>{item.title}</h4>
                  <p>{item.excerpt}</p>
                  <div className="news-item-date">{formatDate(item.published_at)}</div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
