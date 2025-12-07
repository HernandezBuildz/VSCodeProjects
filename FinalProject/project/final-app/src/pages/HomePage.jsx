// src/pages/HomePage.jsx

const HomePage = () => {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Hey, I&apos;m Michael 👋</p>
        <h1>
          Junior dev in progress,
          <br />
          always building the next thing.
        </h1>
        <p className="tagline">
          I work full-time, study Software Engineering, and build web projects
          with HTML, CSS, JavaScript, TypeScript, and React. This site pulls
          together what I&apos;ve been learning this semester.
        </p>

        <div className="hero-actions">
          <a href="/projects" className="btn primary">
            See my projects
          </a>
          <a href="/contact" className="btn secondary">
            Get in touch
          </a>
        </div>
      </section>

      <section className="grid-two">
        <div className="card">
          <h2>What I&apos;m focused on</h2>
          <ul className="list">
            <li>Clean, responsive layouts with HTML5 & CSS3</li>
            <li>Front-end logic with modern JavaScript</li>
            <li>TypeScript for safer, less “mystery behavior” code</li>
            <li>React + React Router for app-style experiences</li>
          </ul>
        </div>
        <div className="card">
          <h2>Why this site exists</h2>
          <p>
            This is my final project for CS601 and also a starting point for a
            real portfolio I can show to recruiters, coworkers, and future
            teammates.
          </p>
        </div>
      </section>
    </>
  );
};

export default HomePage;
