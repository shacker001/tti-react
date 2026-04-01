const COURSES = [
  {
    duration: "6 Months",
    title: "Information Technology & Computing",
    desc: "Master modern computing skills from software development to network administration and cybersecurity fundamentals.",
    modules: ["Web Development & Design", "Database Management", "Networking & Cybersecurity", "Software Engineering Basics"],
    fee: "KES 18,000",
  },
  {
    duration: "12 Months",
    title: "Electrical & Electronics Engineering",
    desc: "Hands-on training in electrical systems, electronics, and renewable energy technologies for the modern technician.",
    modules: ["Electrical Installations", "Solar & Renewable Energy", "Industrial Automation", "Electronics Repair & Maintenance"],
    fee: "KES 22,000",
  },
  {
    duration: "9 Months",
    title: "Business & Entrepreneurship",
    desc: "Develop the commercial skills and entrepreneurial mindset needed to launch, grow, and manage successful enterprises.",
    modules: ["Accounting & Bookkeeping", "Business Management", "Digital Marketing", "Entrepreneurship & Innovation"],
    fee: "KES 15,000",
  },
  {
    duration: "6 Months",
    title: "Automotive Mechanics & Technology",
    desc: "Comprehensive automotive training covering both traditional combustion engines and the growing field of electric vehicles.",
    modules: ["Engine Diagnostics & Repair", "Automotive Electrical Systems", "EV & Hybrid Technologies", "Workshop Management"],
    fee: "KES 20,000",
  },
  {
    duration: "12 Months",
    title: "Hospitality & Catering Management",
    desc: "Prepare for a thriving career in hotels, restaurants, and events with world-class hospitality and culinary training.",
    modules: ["Culinary Arts & Food Science", "Hotel Operations Management", "Event Planning", "Customer Service Excellence"],
    fee: "KES 16,000",
  },
  {
    duration: "9 Months",
    title: "Construction & Civil Works",
    desc: "Gain practical skills in building, plumbing, masonry, and construction project management for the booming construction sector.",
    modules: ["Masonry & Bricklaying", "Plumbing & Pipefitting", "Carpentry & Joinery", "Site Supervision & Safety"],
    fee: "KES 17,000",
  },
];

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
        <p className="course-desc">{course.desc}</p>
        <ul className="course-modules">
          {course.modules.map((m) => (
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

export default function Courses() {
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
      <div className="courses-grid">
        {COURSES.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>
    </section>
  );
}
