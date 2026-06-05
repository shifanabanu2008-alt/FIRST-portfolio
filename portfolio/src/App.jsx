import "./App.css";

export default function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">Shifana Banu</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#internship">Internship</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div>
          <h1>Hi, I'm <span>Shifana Banu</span></h1>
          <a className="btn" href="#contact">Hire Me</a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am <b>Shifana Banu</b>, a passionat about I enjoy creating modern, responsive, and user-friendly web applications
          using React and other web technologies. I love learning new skills and
          improving my coding abilities.
        </p>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <h2>Education</h2>

        <div className="card">
          <h3>Bachelor of Computer Applications (BCA)</h3>
          <p>Jamal Mohamed College</p>
          <p>Currently Pursuing</p>
        </div>
      </section>

      {/* INTERNSHIP */}
      <section id="internship" className="section">
        <h2>Internship</h2>

        <div className="card">
          <h3>Qryptex Internship</h3>
          <p>
            Worked on React JS, Git, GitHub, and Web Development.
            Gained real-time experience in building projects,
            version control, and collaborative development workflow.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills">
          <span>React JS</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>Responsive Design</span>
          <span>Java</span>
          <span>C Programming</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="card">
          <h3>SkillSwap Campus Edition</h3>
          <p>
            A skillswap is a collaborative learning platform where
            user can exchange their skills with others instead of
            paying for course.It helps to learners grow together by 
            sharing knowledge,improving commmunication,and bulding a 
            strong learning community.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="card">
          <p>Email: shifanabanu2008@gmail.com</p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/shifanabanu2008"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/shifanabanu2008
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Shifana Banu | Built with React</p>
      </footer>

    </div>
  );
}