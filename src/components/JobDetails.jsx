
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Building2,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import ApplicationForm from "./ApplicationForm";

function JobDetails({ job, onBack, isSaved, onToggleSaved }) {
  const [showApplication, setShowApplication] = useState(false);

  if (!job) return null;

  if (showApplication) {
    return (
      <ApplicationForm
        job={job}
        onBack={() => setShowApplication(false)}
      />
    );
  }

  const responsibilities = [
    "Build and maintain high-quality user interfaces.",
    "Work with designers to turn designs into functional screens.",
    "Connect frontend components to APIs and manage application data.",
    "Write clean, reusable and maintainable code.",
    "Test your work and improve the user experience.",
  ];

  const requirements = [
    "Experience with the skills listed in this job description.",
    "Understanding of responsive web design.",
    "Ability to communicate and collaborate with a team.",
    "Good problem-solving and debugging skills.",
    "Willingness to learn and receive feedback.",
  ];

  return (
    <main className="details-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={17} />
        Back to jobs
      </button>

      <div className="details-layout">
        <section className="details-main">
          <div className="details-company-header">
            <div className={`company-logo logo-${job.color}`}>
              {job.initials}
            </div>

            <div>
              <span className="details-company-name">{job.company}</span>
              <span className="details-posted">{job.posted}</span>
            </div>

            <button
              className={`bookmark-button details-bookmark ${
                isSaved ? "is-saved" : ""
              }`}
              onClick={onToggleSaved}
              aria-label={isSaved ? "Unsave job" : "Save job"}
            >
              <Bookmark
                size={19}
                fill={isSaved ? "currentColor" : "none"}
              />
            </button>
          </div>

          <h1 className="details-title">{job.role}</h1>

          <div className="details-meta">
            <span><MapPin size={16} /> {job.location}</span>
            <span><BriefcaseBusiness size={16} /> {job.type}</span>
            <span><Clock3 size={16} /> {job.posted}</span>
          </div>

          <div className="details-divider" />

          <section className="details-section">
            <h2>About this role</h2>
            <p>{job.description}</p>
            <p>
              This opportunity is for someone who wants to contribute to
              meaningful products, solve practical problems and grow
              professionally while working with a collaborative team.
            </p>
          </section>

          <section className="details-section">
            <h2>What you'll do</h2>
            <ul className="details-list">
              {responsibilities.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="details-section">
            <h2>What we're looking for</h2>
            <ul className="details-list">
              {requirements.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="details-section">
            <h2>Skills and technologies</h2>
            <div className="job-tags details-tags">
              {job.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </section>
        </section>

        <aside className="details-sidebar">
          <div className="apply-card">
            <span className="section-kicker">JOB SUMMARY</span>

            <div className="salary-block">
              <span>Salary range</span>
              <strong>{job.salary}</strong>
            </div>

            <div className="summary-item">
              <Building2 size={18} />
              <div>
                <span>Company</span>
                <strong>{job.company}</strong>
              </div>
            </div>

            <div className="summary-item">
              <MapPin size={18} />
              <div>
                <span>Location</span>
                <strong>{job.location}</strong>
              </div>
            </div>

            <div className="summary-item">
              <BriefcaseBusiness size={18} />
              <div>
                <span>Employment type</span>
                <strong>{job.type}</strong>
              </div>
            </div>

            <button
              className="details-apply-button"
              onClick={() => setShowApplication(true)}
            >
              Apply for this job <ArrowUpRight size={17} />
            </button>

            <p className="apply-note">
              Review the job requirements before applying.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default JobDetails;
