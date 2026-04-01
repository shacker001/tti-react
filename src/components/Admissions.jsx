const STEPS = [
  {
    num: "01",
    title: "Choose Your Programme",
    text: "Browse our course catalogue and select the programme that aligns with your career goals and interests.",
  },
  {
    num: "02",
    title: "Submit Application",
    text: "Complete the online or physical application form and attach your supporting documents for review.",
  },
  {
    num: "03",
    title: "Receive Offer Letter",
    text: "Our admissions team reviews your application and issues an official offer letter within 5 working days.",
  },
  {
    num: "04",
    title: "Pay & Enrol",
    text: "Confirm your place by paying the registration fee and collecting your student identification and timetable.",
  },
];

const ENTRY_REQUIREMENTS = [
  "Kenya Certificate of Secondary Education (KCSE) or equivalent",
  "Minimum grade D+ (Plain) for certificate programmes",
  "Minimum grade C (Plain) for diploma programmes",
  "Mature applicants considered on individual merit",
  "English language proficiency (spoken & written)",
];

const DOCUMENTS = [
  "Certified copies of academic certificates",
  "National ID or Passport copy",
  "2 recent passport-size photographs",
  "Original birth certificate",
  "Duly completed application form",
];

export default function Admissions() {
  return (
    <section className="admissions" id="admissions">
      <div className="section-header">
        <div className="section-tag">Join TTI</div>
        <h2>Admissions Process</h2>
        <p>
          Our straightforward application process ensures you can start your
          journey without unnecessary barriers.
        </p>
      </div>

      <div className="steps-grid">
        {STEPS.map((step) => (
          <div key={step.num} className="step">
            <div className="step-num">{step.num}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="requirements-box">
        <div className="req-group">
          <h4>Minimum Entry Requirements</h4>
          <ul className="req-list">
            {ENTRY_REQUIREMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="req-group">
          <h4>Required Documents</h4>
          <ul className="req-list">
            {DOCUMENTS.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
