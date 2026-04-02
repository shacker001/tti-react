import { useCourses } from "../api";

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <div className="course-card-top">
        <div className="course-duration">{course.duration}</div>
        <h3>{course.title}</h3>
      </div>
      <div className="course-card-body">
        <p className="course-desc">{course.description}</p>
        <ul className="course-modules">
          {(course.modules || []).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="course-footer">
        <div className="course-fee">
          {course.fee} <span>/ semester</span>
        </div>
        <button className="btn-sm" onClick={() => scrollTo("#admissions")}>
          Enrol
        </button>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="course-card" style={{ opacity: 0.5 }}>
      <div className="course-card-top" style={{ minHeight: 140 }} />
      <div className="course-card-body">
        <div style={{ background: "var(--gray-200)", height: 14, borderRadius: 4, marginBottom: 10, width: "80%" }} />
        <div style={{ background: "var(--gray-200)", height: 14, borderRadius: 4, marginBottom: 10, width: "60%" }} />
        <div style={{ background: "var(--gray-200)", height: 14, borderRadius: 4, width: "70%" }} />
      </div>
    </div>
  );
}

export default function Courses() {
  const { data, loading, error } = useCourses();
  const courses = data?.results ?? data ?? [];

  return (
    <section id="courses">
      <div className="section-header">
        <div className="section-tag">Our Programmes</div>
        <h2>Courses &amp; Departments</h2>
        <p>
          Discover our range of professionally accredited programmes designed to
          meet current industry demands.
        </p>
      </div>

      {error && (
        <div style={{ padding: "20px", color: "#a32d2d", background: "#fcebeb", borderRadius: "var(--radius)", marginBottom: "24px" }}>
          Could not load courses. Please refresh the page or contact us directly.
        </div>
      )}

      <div className="courses-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
      </div>
    </section>
  );
}
