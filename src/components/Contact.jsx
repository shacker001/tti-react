import { useState } from "react";
import { submitEnquiry } from "../api";

const CONTACT_INFO = [
  { icon: "📍", label: "Location", value: "123 Institute Road, Nairobi, Kenya" },
  { icon: "📞", label: "Phone",    value: "+254 700 000 000 / +254 720 000 000" },
  { icon: "✉️", label: "Email",    value: "admissions@tti.ac.ke" },
  { icon: "🕐", label: "Office Hours", value: "Mon – Fri: 8:00 AM – 5:00 PM | Sat: 9:00 AM – 1:00 PM" },
];

const PROGRAMMES = [
  "Information Technology & Computing",
  "Electrical & Electronics Engineering",
  "Business & Entrepreneurship",
  "Automotive Mechanics & Technology",
  "Hospitality & Catering Management",
  "Construction & Civil Works",
  "Other / General Enquiry",
];

const INITIAL_FORM = {
  first_name: "",
  last_name:  "",
  email:      "",
  phone:      "",
  programme:  "",
  message:    "",
};

export default function Contact() {
  const [form,        setForm]        = useState(INITIAL_FORM);
  const [submitted,   setSubmitted]   = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setServerError("");
    try {
      await submitEnquiry(form);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section-header">
        <div className="section-tag">Get in Touch</div>
        <h2>Contact Us</h2>
        <p>
          We're here to answer your questions about programmes, admissions, and
          opportunities at TTI.
        </p>
      </div>

      <div className="contact-grid">
        {/* Info column */}
        <div className="contact-info">
          {CONTACT_INFO.map((item) => (
            <div key={item.label} className="contact-item">
              <div className="contact-icon">{item.icon}</div>
              <div className="contact-item-text">
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </div>
            </div>
          ))}

          <div style={{ marginTop: "36px" }}>
            <div className="section-tag" style={{ marginBottom: "16px" }}>
              Quick Application
            </div>
            <p style={{ fontSize: "14.5px", color: "var(--gray-500)", marginBottom: "20px" }}>
              Ready to start? Applications take less than 10 minutes. Our
              admissions team responds within 24 hours.
            </p>
            <button className="btn-primary">Download Application Form →</button>
          </div>
        </div>

        {/* Form column */}
        <div>
          <div className="contact-form">
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px" }}>
                Send Enquiry
              </div>
              <div style={{ fontSize: "22px", fontFamily: "'Playfair Display', serif", color: "var(--navy)" }}>
                We'd love to hear from you
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="first_name">First Name</label>
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    placeholder="John"
                    value={form.first_name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="last_name">Last Name</label>
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    placeholder="Doe"
                    value={form.last_name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john.doe@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+254 700 000 000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="programme">Programme of Interest</label>
                <select
                  id="programme"
                  name="programme"
                  value={form.programme}
                  onChange={handleChange}
                >
                  <option value="">Select a programme...</option>
                  {PROGRAMMES.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about yourself or ask us anything..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Server-side error */}
              {serverError && (
                <div style={{ background: "#fcebeb", border: "1px solid #f09595", borderRadius: "var(--radius)", padding: "12px 16px", fontSize: "14px", color: "#a32d2d", marginBottom: "14px" }}>
                  ⚠ {serverError}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", opacity: submitting ? 0.7 : 1 }}
                disabled={submitting}
              >
                {submitting ? "Sending…" : "Send Message →"}
              </button>

              {submitted && (
                <div className="form-success">
                  ✓ Thank you! Your enquiry has been received. We'll be in touch within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
