
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Send,
  User,
  Mail,
  Link as LinkIcon,
  FileText,
} from "lucide-react";

function ApplicationForm({ job, onBack }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    portfolio: "",
    coverLetter: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="application-page">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={38} />
          </div>

          <span className="section-kicker">APPLICATION COMPLETE</span>
          <h1>Application prepared!</h1>

          <p>
            Your application for <strong>{job.role}</strong> at{" "}
            <strong>{job.company}</strong> has been completed in this demo.
          </p>

          <p className="demo-notice">
            This is a portfolio demonstration. Your details have not been
            sent to the hiring company because HireFlow is not connected to
            an application backend yet.
          </p>

          <button className="details-apply-button" onClick={onBack}>
            Return to job details <ArrowUpRight size={17} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="application-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to job details
      </button>

      <div className="application-layout">
        <section className="application-main">
          <span className="section-kicker">TAKE THE NEXT STEP</span>
          <h1>Apply for this position</h1>
          <p className="application-intro">
            Complete your details below to prepare your application.
          </p>

          <div className="application-job-summary">
            <div className={`company-logo logo-${job.color}`}>
              {job.initials}
            </div>

            <div>
              <strong>{job.role}</strong>
              <span>{job.company} · {job.location}</span>
            </div>
          </div>

          <form className="application-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="fullName">
                <User size={15} /> Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
                minLength={2}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">
                <Mail size={15} /> Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="portfolio">
                <LinkIcon size={15} /> Portfolio or LinkedIn URL
              </label>
              <input
                id="portfolio"
                name="portfolio"
                type="url"
                placeholder="https://yourportfolio.com"
                value={formData.portfolio}
                onChange={handleChange}
              />
              <span className="field-hint">
                Optional — share your work or professional profile.
              </span>
            </div>

            <div className="form-field">
              <label htmlFor="coverLetter">
                <FileText size={15} /> Cover letter
              </label>
              <textarea
                id="coverLetter"
                name="coverLetter"
                placeholder="Tell the employer why you're a good fit..."
                value={formData.coverLetter}
                onChange={handleChange}
                required
                minLength={20}
                rows={6}
              />
              <span className="field-hint">
                Write at least 20 characters.
              </span>
            </div>

            <button className="details-apply-button submit-application" type="submit">
              Submit application <Send size={16} />
            </button>
          </form>
        </section>

        <aside className="application-sidebar">
          <h3>Before you submit</h3>

          <div className="application-tip">
            <CheckCircle2 size={18} />
            <p>Use an email address you can access.</p>
          </div>

          <div className="application-tip">
            <CheckCircle2 size={18} />
            <p>Make sure your portfolio links work.</p>
          </div>

          <div className="application-tip">
            <CheckCircle2 size={18} />
            <p>Explain your skills clearly in your cover letter.</p>
          </div>

          <div className="application-reminder">
            This demo does not send applications to employers yet.
          </div>
        </aside>
      </div>
    </main>
  );
}

export default ApplicationForm;
