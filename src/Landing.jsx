import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./Landing.css";

const NAV = [
  ["features", "Features"],
  ["how", "How it works"],
];

const ICONS = {
  cap: "M2 9l10-5 10 5-10 5L2 9zm4 2.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6",
  users: "M16 20v-1.5a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4V20M9 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm13 9.5v-1.5a4 4 0 0 0-3-3.9M16 3.6a3.5 3.5 0 0 1 0 6.8",
  book: "M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5zm0 0v14",
  sliders: "M4 6h9m4 0h3M4 12h3m4 0h9M4 18h11m4 0h1M15 4v4M9 10v4M17 16v4",
  chart: "M4 4v16h16M8 15l3.5-4 3 2.5L20 7",
  bell: "M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9zm4 11a2.2 2.2 0 0 0 4 0",
  shield: "M12 3l8 3v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3zm-3.5 9l2.5 2.5 4.5-4.5",
};

const FEATURES = [
  { icon: "users", title: "Student Records", desc: "Unified profiles for admissions, grades, attendance and progression, updated in real time.", wide: true, chips: ["Admissions", "Grades", "Attendance", "Progression"] },
  { icon: "book", title: "Faculty Tools", desc: "Upload materials, manage assessments and monitor cohorts from one workspace." },
  { icon: "sliders", title: "Admin Console", desc: "Departments, access control, audit logs and exportable reports in one view." },
  { icon: "chart", title: "Live Analytics", desc: "Spot at-risk students, course trends and retention signals early.", wide: true, dark: true, graph: true },
  { icon: "bell", title: "Smart Notifications", desc: "Alerts for deadlines, attendance drops and grade thresholds, sent to the right people.", wide: true, chips: ["Deadlines", "Attendance drops", "Grade thresholds"] },
  { icon: "shield", title: "Enterprise Security", desc: "Role-based permissions, SSO support and audit trails." },
];

const STEPS = [
  ["Import your data", "Bring over student and faculty records with guided import tools."],
  ["Configure roles", "Set up departments and permissions to match your institution."],
  ["Go live", "Launch with training, documentation and a dedicated contact."],
  ["Grow with data", "Use analytics to find trends and improve outcomes."],
];

const STATS = [
  { value: 250, suffix: "+", label: "Universities" },
  { value: 50, suffix: "K+", label: "Active students" },
  { value: 5, suffix: "K+", label: "Faculty members" },
  { value: 99.9, suffix: "%", label: "Uptime SLA", decimals: 1 },
];

// Sample data for the interactive preview
const VIEWS = {
  Enrollment: { value: "12,480", note: "students this year", line: [30, 38, 35, 52, 58, 72, 86] },
  Attendance: { value: "91.2%", note: "average this term", line: [62, 70, 66, 78, 74, 85, 82] },
  "Avg GPA": { value: "3.74", note: "across departments", line: [48, 46, 55, 60, 68, 70, 78] },
};

const DEPTS = [
  ["Computer Science", 88],
  ["Business", 76],
  ["Medicine", 93],
];

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Chart({ points, className }) {
  const path = points
    .map((p, i) => `${i ? "L" : "M"}${(i * 600) / (points.length - 1)},${110 - p}`)
    .join(" ");
  return (
    <svg className={className} viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${className}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f8cff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#2f8cff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="area" d={`${path} L600,120 L0,120 Z`} fill={`url(#${className}-fill)`} />
      <path className="line" d={path} pathLength="1" />
    </svg>
  );
}

function Preview() {
  const [view, setView] = useState("Enrollment");
  const data = VIEWS[view];

  return (
    <div className="lp-stage rise d4">
      <div className="lp-window">
        <aside className="lp-side" aria-hidden="true">
          <span className="lp-logo"><Icon name="cap" size={18} /></span>
          {["chart", "users", "book", "bell", "sliders"].map((name, i) => (
            <span key={name} className={i === 0 ? "on" : ""}><Icon name={name} size={18} /></span>
          ))}
        </aside>

        <div className="lp-dash">
          <div className="lp-dash-head">
            <strong>Overview</strong>
            <em>Sample data</em>
            <div className="lp-tabs" role="group" aria-label="Choose a metric">
              {Object.keys(VIEWS).map((name) => (
                <button key={name} type="button" aria-pressed={view === name}
                  onClick={() => setView(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="lp-panel" key={view}>
            <div className="lp-figure">
              <strong>{data.value}</strong>
              <span>{data.note}</span>
            </div>
            <Chart points={data.line} className="lp-chart" />
          </div>

          <div className="lp-depts">
            {DEPTS.map(([label, width]) => (
              <div key={label}>
                <span>{label}<b>{width}%</b></span>
                <i><u style={{ width: `${width}%` }} /></i>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lp-toast one" aria-hidden="true">
        <span><Icon name="bell" size={18} /></span>
        <p><strong>Assignment due</strong>Reminder sent to students</p>
      </div>
      <div className="lp-toast two" aria-hidden="true">
        <span><Icon name="shield" size={18} /></span>
        <p><strong>Role updated</strong>Faculty access granted</p>
      </div>
    </div>
  );
}

// Counts up from 0 when scrolled into view
function Counter({ value, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start;
      const tick = (time) => {
        start = start ?? time;
        const progress = Math.min((time - start) / 1600, 1);
        setCurrent(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <strong ref={ref}>{current.toFixed(decimals)}{suffix}</strong>;
}

// Lets a soft light follow the pointer across a card
const spotlight = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

function Landing() {
  const pageRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const page = pageRef.current;

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          reveal.unobserve(entry.target);
        }),
      { threshold: 0.15 }
    );
    page.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // Straightens the preview and fills the progress bar while scrolling
      const max = document.documentElement.scrollHeight - window.innerHeight;
      page.style.setProperty("--progress", max > 0 ? window.scrollY / max : 0);
      page.style.setProperty("--tilt", `${Math.max(0, 9 - window.scrollY / 40)}deg`);
      const current = NAV.map(([id]) => id).filter((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top < 200 && box.bottom > 200;
      });
      setActive(current[0] || "");
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="lp" ref={pageRef}>
      <nav className={`lp-nav ${scrolled || menuOpen ? "scrolled" : ""}`}>
        <div className="lp-wrap">
          <Link to="/" className="lp-brand">
            <span className="lp-logo"><Icon name="cap" size={18} /></span>
            UniPortal
          </Link>

          <button type="button" className={`lp-burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}
            aria-label="Menu">
            <i /><i />
          </button>

          <div className={`lp-menu ${menuOpen ? "open" : ""}`}>
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}
                className={active === id ? "active" : ""}>
                {label}
              </a>
            ))}
            <Link to="/Contact">Contact</Link>
            <Link to="/Login">Sign in</Link>
            <Link to="/register" className="lp-btn small">Get started</Link>
          </div>
        </div>
        <span className="lp-progress" />
      </nav>

      <header className="lp-hero">
        <div className="lp-aurora" aria-hidden="true"><i /><i /><i /></div>

        <p className="lp-pill rise"><i />Now serving 250+ universities</p>
        <h1 className="rise d1">
          Run your university
          <span>with total clarity.</span>
        </h1>
        <p className="lp-lead rise d2">
          Student records, faculty collaboration and analytics in one calm,
          connected platform.
        </p>
        <div className="lp-actions rise d3">
          <Link to="/register" className="lp-btn">Start free trial</Link>
          <a href="#how" className="lp-btn ghost">See how it works</a>
        </div>

        <Preview />
      </header>

      <section className="lp-stats lp-wrap">
        {STATS.map((stat) => (
          <div key={stat.label} data-reveal>
            <Counter {...stat} />
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="lp-section tinted" id="features">
        <div className="lp-wrap">
          <header className="lp-heading" data-reveal>
            <small>Platform</small>
            <h2>Built for every role.</h2>
            <p>From admissions to graduation, everyone works from the same source.</p>
          </header>

          <div className="lp-grid">
            {FEATURES.map((f) => (
              <article key={f.title} data-reveal onPointerMove={spotlight}
                className={`lp-card ${f.wide ? "wide" : ""} ${f.dark ? "dark" : ""}`}>
                <span className="lp-icon"><Icon name={f.icon} /></span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                {f.chips && (
                  <ul>{f.chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
                )}
                {f.graph && <Chart points={[20, 34, 28, 50, 46, 70, 64, 90]} className="lp-spark" />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section" id="how">
        <div className="lp-wrap">
          <header className="lp-heading" data-reveal>
            <small>Getting started</small>
            <h2>Up and running in days.</h2>
            <p>Four simple steps from your old system to your new one.</p>
          </header>

          <ol className="lp-steps">
            {STEPS.map(([title, desc], i) => (
              <li key={title} data-reveal style={{ "--delay": `${i * 180}ms` }}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lp-wrap">
        <div className="lp-cta" data-reveal onPointerMove={spotlight}>
          <h2>Ready when you are.</h2>
          <p>Free 30-day trial. No credit card.</p>
          <div className="lp-actions">
            <Link to="/register" className="lp-btn light">Get started</Link>
            <Link to="/Contact" className="lp-btn outline">Talk to sales</Link>
          </div>
        </div>
      </section>

      <footer className="lp-footer lp-wrap">
        <div>
          <Link to="/" className="lp-brand">
            <span className="lp-logo"><Icon name="cap" size={18} /></span>
            UniPortal
          </Link>
          <p>One platform for students, faculty and administrators.</p>
        </div>
        <nav aria-label="Product">
          <strong>Product</strong>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
        </nav>
        <nav aria-label="Account">
          <strong>Account</strong>
          <Link to="/Login">Sign in</Link>
          <Link to="/register">Register</Link>
          <Link to="/Contact">Contact</Link>
        </nav>
        <small>© 2026 UniPortal. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default Landing;