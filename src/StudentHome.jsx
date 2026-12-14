import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Icon, getUserName } from "./StudentLayout";

const CARDS = [
  ["/courses", "book", "My Courses", "View enrolled subjects and materials", "blue"],
  ["/results", "chart", "Results", "Check semester results", "violet"],
  ["/assignments", "file", "Assignments", "View and submit assignments", "pink"],
  ["/library", "library", "Digital Library", "Access ebooks and study materials", "green"],
];

// Shown only when no schedule is passed in
const SAMPLE_CLASSES = [
  { id: "s1", code: "CS101", name: "Introduction to Computer Science" },
  { id: "s2", code: "MATH201", name: "Calculus II" },
  { id: "s3", code: "ENG101", name: "English Communication" },
];

function StudentHome({ announcements, schedule }) {
  const navigate = useNavigate();

  const name = getUserName();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long",
  });
  const hasSchedule = schedule && schedule.length > 0;
  const classes = hasSchedule ? schedule : SAMPLE_CLASSES;

  return (
    <div className="sh-home">
        <section className="sh-welcome sh-rise">
          <div>
            <p>{today}</p>
            <h1>{greeting}, {name.split(" ")[0]}.</h1>
            <p>Track your courses, assignments and academic progress.</p>
          </div>
          <div className="sh-buttons">
            <button type="button" className="sh-btn ghost" onClick={() => navigate("/timetable")}>
              Full schedule
            </button>
            <button type="button" className="sh-btn" onClick={() => navigate("/results")}>
              Academic progress
            </button>
          </div>
        </section>

        <section className="sh-feature sh-rise d1">
          <span>Featured</span>
          <h2>University Innovation Week</h2>
          <p>Join workshops, tech talks and competitions during Innovation Week starting Monday!</p>
        </section>

        <div className="sh-cards">
          {CARDS.map(([to, icon, title, desc, tone], i) => (
            <Link key={to} to={to} className="sh-card sh-rise"
              style={{ animationDelay: `${160 + i * 80}ms` }}>
              <span className={`sh-tile ${tone}`}><Icon name={icon} size={22} /></span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="sh-go"><Icon name="arrow" size={18} /></span>
            </Link>
          ))}
        </div>

        <div className="sh-columns">
          <section className="sh-panel sh-rise d3">
            <div className="sh-head">
              <h2>Latest announcements</h2>
              <button type="button" onClick={() => navigate("/announcements")}>View all</button>
            </div>

            {announcements && announcements.length > 0 ? (
              announcements.map((item) => (
                <article key={item.id} className="sh-news">
                  <span className="sh-chip">{item.category || "General"}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))
            ) : (
              <div className="sh-empty">
                <Icon name="bell" size={28} />
                <p>No new announcements right now.</p>
              </div>
            )}
          </section>

          <section className="sh-panel sh-rise d4">
            <div className="sh-head">
              <h2>Today's classes</h2>
              <button type="button" onClick={() => navigate("/timetable")}>View all</button>
            </div>
            {!hasSchedule && <p className="sh-note">Sample classes</p>}

            <ol className="sh-timeline">
              {classes.map((cls) => (
                <li key={cls.id}>
                  <span className="sh-chip">{cls.code}</span>
                  <h3>{cls.name}</h3>
                  {cls.time && <p><strong>{cls.time}</strong> · {cls.day}</p>}
                </li>
              ))}
            </ol>
          </section>
        </div>
    </div>
  );
}

export default StudentHome;