import './App.css';
import profile from './assets/images/profile.jpg';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile-pic">
        <img src={profile} alt="Profile" className="profile-pic" />
        <h1 className="sidebar-name">Justin Vince<br />Sunga</h1>
      </div>

      <div className="sidebar-section">
        <h2>Contact</h2>
        <p><strong>Address</strong><br />Mexico, Pampanga</p>
        <p><strong>Phone</strong><br />+63 962 4800 686</p>
        <p><strong>E-mail</strong><br />jvmsunga.student@ua.edu.ph</p>
      </div>

      <div className="sidebar-section">
        <h2>Skills</h2>
        <ul>
          <li>Backend Development (Node.js, Express)</li>
          <li>Database Management (SQL, MongoDB)</li>
          <li>API Design & Integration</li>
          <li>Problem Solving & Debugging</li>
          <li>Version Control (Git & GitHub)</li>
          <li>Communication & Teamwork</li>
        </ul>
      </div>
    </aside>
  );
}

function Profile() {
  return (
    <section className="main-section">
      <p>
        Motivated backend developer with experience in building APIs,
        managing databases, and ensuring smooth server-side operations.
        Adept at solving complex problems, optimizing performance, and
        collaborating effectively with cross-functional teams.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section className="main-section">
      <h2 className="main-title">Education</h2>
      <div className="edu-entry">
        <h3>Bachelor of Science: Information Technology</h3>
        <p>University of the Assumption</p>
      </div>
      <div className="edu-entry">
        <h3>High School Diploma</h3>
        <p>Arayat Holy Child Education Foundation Inc.</p>
      </div>
    </section>
  );
}

function JobEntry({ date, title, company, description }) {
  return (
    <div className="job-entry">
      <div className="job-date">{date}</div>
      <div className="job-details">
        <h3>{title}</h3>
        <p className="company">{company}</p>
        <ul>
          {description.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section className="main-section">
      <h2 className="main-title">Experience</h2>
      <JobEntry
        date="2029 - Current"
        title="Freelance Web Developer"
        company="Self-employed"
        description={[
          "Developed custom websites for small businesses",
          "Implemented responsive design and SEO best practices",
          "Deployed projects using shared hosting and Git",
        ]}
      />
      <JobEntry
        date="2027 - 2029"
        title="Backend Developer Intern"
        company="Tech Solutions Inc."
        description={[
          "Built and optimized REST APIs using Node.js and Express",
          "Improved database queries for faster performance",
          "Collaborated with frontend teams to integrate APIs",
        ]}
      />
    </section>
  );
}

// ---------------- App ----------------
function App() {
  return (
    <div className="resume-container">
      <Sidebar />
      <main className="main-content">
        <Profile />
        <Education />
        <Experience />
      </main>
    </div>
  );
}

export default App;