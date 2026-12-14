import { useEffect, useMemo, useState } from "react";
import {
  Search, MapPin, BriefcaseBusiness, Bookmark, ArrowUpRight,
  X, Menu, ChevronDown, Sparkles, Clock3, Sun, Moon, Mail,
} from "lucide-react";
import JobDetails from "./components/JobDetails";
import "./App.css";

function LinkedInIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.53v16.94c0 .85.69 1.53 1.55 1.53h16.9c.86 0 1.55-.68 1.55-1.53V3.53c0-.85-.69-1.53-1.55-1.53ZM7.94 18.45H4.97V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 .02-3.44 1.72 1.72 0 0 1-.02 3.44Zm12 10.74h-2.97v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.68H9.21V9h2.85v1.29h.04c.4-.74 1.36-1.52 2.8-1.52 3 0 3.55 1.97 3.55 4.54v5.14Z" />
    </svg>
  );
}

function InstagramIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GitHubIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function CountUp({ target, suffix = "", animate }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) {
      setCount(0);
      return;
    }

    let startTime = null;
    let frame;

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / 1600, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * target));

      if (progress < 1) frame = requestAnimationFrame(updateCount);
    };

    frame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(frame);
  }, [target, animate]);

  return <>{count.toLocaleString()}{suffix}</>;
}

/* Defined outside App so React doesn't remount it on every render */
function ThemeButton({ theme, onToggle, floating = false }) {
  return (
    <button
      type="button"
      className={`theme-toggle ${floating ? "theme-toggle-floating" : ""}`}
      onClick={onToggle}
      aria-label="Toggle daylight and dark mode"
      title={theme === "light" ? "Switch to dark mode" : "Switch to daylight mode"}
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}

const jobs = [
  {
    id: 1, company: "Stripe", logo: "S", logoColor: "#635bff",
    role: "Frontend Developer", location: "Remote", type: "Full-time",
    category: "Technology", salary: "$4,000 - $6,000 / month",
    posted: "2 days ago",
    description: "Join Stripe's product engineering team to build reliable and beautiful payment experiences for businesses around the world.",
    tags: ["React", "JavaScript", "TypeScript", "CSS"],
  },
  {
    id: 2, company: "Notion", logo: "N", logoColor: "#191919",
    role: "Product Designer", location: "Remote", type: "Full-time",
    category: "Design", salary: "$3,500 - $5,000 / month",
    posted: "1 day ago",
    description: "Help create simple and intuitive product experiences that make teams more productive and creative.",
    tags: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    id: 3, company: "Paystack", logo: "P", logoColor: "#00a5e8",
    role: "Software Engineer", location: "Lagos, Nigeria", type: "Full-time",
    category: "Technology", salary: "₦700k - ₦1.2m / month",
    posted: "3 days ago",
    description: "Work with a talented engineering team building payment infrastructure that powers businesses across Africa.",
    tags: ["Node.js", "React", "APIs", "Git"],
  },
  {
    id: 4, company: "HubSpot", logo: "H", logoColor: "#ff7a59",
    role: "Digital Marketing Specialist", location: "Remote", type: "Contract",
    category: "Marketing", salary: "$2,500 - $4,000 / month",
    posted: "4 days ago",
    description: "Develop and execute digital marketing campaigns that help businesses connect with customers and grow.",
    tags: ["SEO", "Content", "Analytics", "Marketing"],
  },
  {
    id: 5, company: "Flutterwave", logo: "F", logoColor: "#f5a623",
    role: "Backend Developer", location: "Lagos, Nigeria", type: "Full-time",
    category: "Technology", salary: "₦800k - ₦1.5m / month",
    posted: "5 days ago",
    description: "Build scalable backend systems that support secure payments and financial services across Africa.",
    tags: ["Node.js", "Python", "PostgreSQL", "AWS"],
  },
  {
    id: 6, company: "Canva", logo: "C", logoColor: "#7d2ae8",
    role: "UI/UX Designer", location: "Remote", type: "Part-time",
    category: "Design", salary: "$2,000 - $3,500 / month",
    posted: "1 week ago",
    description: "Create engaging design experiences and help make visual communication accessible to everyone.",
    tags: ["Figma", "UI Design", "UX", "Design Systems"],
  },
];

const categories = ["All", "Technology", "Design", "Marketing", "Finance", "Customer Support"];

function App() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");
  const [savedJobs, setSavedJobs] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("hireflow-theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("hireflow-theme", theme);
    } catch {
      /* storage unavailable, ignore */
    }
  }, [theme]);

  /* The stats section isn't rendered while a job is open, so re-attach the observer when returning */
  useEffect(() => {
    if (selectedJob) return;

    const section = document.querySelector("#hireflow-stats");
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      setStatsVisible(entry.isIntersecting);
    }, { threshold: 0.3 });

    observer.observe(section);
    return () => observer.disconnect();
  }, [selectedJob]);

  const filteredJobs = useMemo(() => jobs.filter((job) => {
    const term = search.toLowerCase();
    const searchMatch = job.role.toLowerCase().includes(term) ||
      job.company.toLowerCase().includes(term) ||
      job.tags.some((tag) => tag.toLowerCase().includes(term));
    const locationMatch = job.location.toLowerCase().includes(location.toLowerCase());
    const categoryMatch = category === "All" || job.category === category;
    const savedMatch = !showSavedOnly || savedJobs.includes(job.id);

    return searchMatch && locationMatch && categoryMatch && savedMatch;
  }), [search, location, category, savedJobs, showSavedOnly]);

  const toggleSaveJob = (id) => {
    setSavedJobs((previous) => previous.includes(id)
      ? previous.filter((item) => item !== id)
      : [...previous, id]);
  };

  const scrollToJobs = () => {
    setSelectedJob(null);
    setMenuOpen(false);
    /* Wait a tick so #jobs exists if we're coming back from the details page */
    setTimeout(() => {
      document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("All");
    setShowSavedOnly(false);
  };

  const goToCategory = (name) => {
    setSearch("");
    setLocation("");
    setShowSavedOnly(false);
    setCategory(name);
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  if (selectedJob) {
    return (
      <>
        <JobDetails
          job={{
            ...selectedJob,
            initials: selectedJob.logo,
            color: "custom",
          }}
          onBack={() => setSelectedJob(null)}
          isSaved={savedJobs.includes(selectedJob.id)}
          onToggleSaved={() => toggleSaveJob(selectedJob.id)}
        />
        <ThemeButton theme={theme} onToggle={toggleTheme} floating />
      </>
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">H</span><span>HIREFLOW</span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#jobs" onClick={() => setMenuOpen(false)}>Find Jobs</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <div className="navbar-actions">
          <ThemeButton theme={theme} onToggle={toggleTheme} />
          <button type="button" className="nav-button" onClick={scrollToJobs}>
            Explore Jobs <ArrowUpRight size={16} />
          </button>
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <main>
        {/* className is "hero" so it matches the CSS */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-label"><Sparkles size={15} /><span>YOUR CAREER STARTS HERE</span></div>
            <h1>Find work that<br /><span>moves you forward.</span></h1>
            <p>Discover opportunities from companies around the world. Find the right role, build your future, and take your next career step.</p>

            <form
              className="hero-search"
              onSubmit={(event) => {
                event.preventDefault();
                document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="search-field">
                <Search size={19} />
                <input
                  placeholder="Job title or keyword"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  autoComplete="off"
                />
              </div>
              <div className="search-divider" />
              <div className="location-field">
                <MapPin size={19} />
                <input
                  placeholder="Location"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  autoComplete="off"
                  name="job-location"
                />
              </div>
              <button type="submit" className="search-button">Search Jobs <ArrowUpRight size={17} /></button>
            </form>

            <div className="popular-searches">
              <span>Popular:</span>
              {["Remote", "Developer", "Designer", "Marketing"].map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    if (item === "Remote") {
                      setLocation("Remote");
                      setSearch("");
                    } else {
                      setSearch(item);
                      setLocation("");
                    }
                    scrollToJobs();
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <div className="decoration-circle circle-one" />
            <div className="decoration-circle circle-two" />
            <div className="floating-card floating-card-one">
              <div className="floating-icon"><BriefcaseBusiness size={19} /></div>
              <div><strong>New opportunities</strong><span>Find your next role</span></div>
            </div>
            <div className="floating-card floating-card-two">
              <div className="floating-icon"><Sparkles size={19} /></div>
              <div><strong>Career growth</strong><span>Make your next move</span></div>
            </div>
          </div>
        </section>

        <section className="stats-section" id="hireflow-stats">
          <div className="stat-item"><h2><CountUp target={500} suffix="+" animate={statsVisible} /></h2><p>Job opportunities</p></div>
          <div className="stat-item"><h2><CountUp target={120} suffix="+" animate={statsVisible} /></h2><p>Partner companies</p></div>
          <div className="stat-item"><h2><CountUp target={30} suffix="+" animate={statsVisible} /></h2><p>Career categories</p></div>
          <div className="stat-item"><h2><CountUp target={24} suffix="/7" animate={statsVisible} /></h2><p>Access to opportunities</p></div>
        </section>

        <section className="jobs-section" id="jobs">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">OPPORTUNITIES FOR YOU</span>
              <h2>Explore latest jobs</h2>
              <p>Find opportunities that match your skills and ambitions.</p>
            </div>
            <button type="button" className="view-all-button" onClick={clearFilters}>
              View all jobs <ArrowUpRight size={17} />
            </button>
          </div>

          <div className="job-filters">
            <div className="category-list">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? "active" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`saved-filter ${showSavedOnly ? "active" : ""}`}
              onClick={() => setShowSavedOnly((current) => !current)}
            >
              <Bookmark size={16} /> Saved ({savedJobs.length})
            </button>
          </div>

          <div className="jobs-results-heading">
            <span>Showing <strong>{filteredJobs.length}</strong> opportunities</span>
            <button type="button" className="sort-button" onClick={clearFilters}>
              Clear filters <ChevronDown size={15} />
            </button>
          </div>

          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <article className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div className="company-logo" style={{ backgroundColor: job.logoColor, color: "#fff" }}>{job.logo}</div>
                  <button
                    type="button"
                    className={`bookmark-button ${savedJobs.includes(job.id) ? "saved" : ""}`}
                    onClick={() => toggleSaveJob(job.id)}
                    aria-label={savedJobs.includes(job.id) ? "Remove saved job" : "Save job"}
                  >
                    <Bookmark size={19} fill={savedJobs.includes(job.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="job-card-company">{job.company}</div>
                <h3>{job.role}</h3>
                <div className="job-meta">
                  <span><MapPin size={15} />{job.location}</span>
                  <span><BriefcaseBusiness size={15} />{job.type}</span>
                </div>
                <div className="job-tags">{job.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="job-card-bottom">
                  <div>
                    <strong>{job.salary}</strong>
                    <span className="job-posted"><Clock3 size={13} />{job.posted}</span>
                  </div>
                  <button
                    type="button"
                    className="view-job-button"
                    onClick={() => setSelectedJob(job)}
                    aria-label={`View ${job.role} at ${job.company}`}
                  >
                    <ArrowUpRight size={19} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="empty-state">
              <Search size={30} />
              <h3>No jobs found</h3>
              <p>Try another keyword, location, or category.</p>
              <button type="button" onClick={clearFilters}>Clear all filters</button>
            </div>
          )}
        </section>

        <section className="cta-section" id="about">
          <div className="cta-text">
            <span className="section-eyebrow">YOUR NEXT CHAPTER</span>
            <h2>Your next opportunity<br />is closer than you think.</h2>
            <p>Take control of your career. Explore new opportunities and discover what you can achieve.</p>
          </div>
          <button type="button" onClick={scrollToJobs}>
            Explore opportunities <ArrowUpRight size={18} />
          </button>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-cta-section">
          <div className="footer-cta-content">
            <span>YOUR NEXT MOVE STARTS HERE</span>
            <h2>Ready to find your next opportunity?</h2>
            <p>Discover opportunities. Build your future. Make your next career move with HireFlow.</p>
          </div>
          <button type="button" className="footer-cta-button" onClick={scrollToJobs}>
            Explore jobs <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="footer-main">
          <div className="footer-brand-section">
            <a href="#home" className="footer-brand"><span className="brand-mark">H</span><span>HIREFLOW</span></a>
            <p>Discover opportunities. Build your future. Your next career move starts here.</p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href="mailto:hello@hireflow.com" aria-label="Email"><Mail size={17} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <a href="#home">Home</a>
            <a href="#jobs">Find Jobs</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links">
            <h4>Categories</h4>
            {["Technology", "Design", "Marketing", "Finance"].map((name) => (
              <a key={name} href="#jobs" onClick={() => goToCategory(name)}>{name}</a>
            ))}
          </div>

          <div className="footer-links">
            <h4>For job seekers</h4>
            <a href="#jobs" onClick={clearFilters}>Browse opportunities</a>
            <a
              href="#jobs"
              onClick={() => {
                clearFilters();
                setLocation("Remote");
              }}
            >
              Remote jobs
            </a>
            <a href="#jobs" onClick={clearFilters}>Career opportunities</a>
            <a href="#jobs" onClick={() => setShowSavedOnly(true)}>Saved jobs</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} HireFlow. All rights reserved.</p>
          <div className="footer-bottom-links"><a href="#contact">Privacy</a><a href="#contact">Terms</a></div>
          <div className="footer-made">Made for your next move<span className="footer-blue-dot" /></div>
        </div>
      </footer>
    </div>
  );
}

export default App;