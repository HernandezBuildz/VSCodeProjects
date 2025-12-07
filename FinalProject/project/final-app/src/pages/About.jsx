// src/pages/About.jsx
import {
  skills,
  groupSkillsByCategory,
  getYearsOfExperience,
  makeSkillSummary,
} from "../lib/profileData";

function About() {
  const grouped = groupSkillsByCategory(skills);
  const summary = makeSkillSummary(skills);

  return (
    <section className="page about-page">
      <div className="section">
        <h1>About Me</h1>
        <p className="lead">
          I&apos;m working on my Master&apos;s in Software Engineering while working
          full-time in a member-focused role. Most nights are a mix of homework,
          Python and Java assignments, React projects, and trying not to break my
          dev environment.
        </p>

        <p className="about-summary">{summary}</p>

        <div className="grid-two">
          <div className="card">
            <h2>Background</h2>
            <p>
              I come from a finance / customer service background, so I care a
              lot about real-world use cases, clear communication, and making
              things actually usable for people who are stressed or in a hurry.
            </p>
            <p>
              On the tech side, I&apos;ve taken courses in Python, Java, web
              development, and data structures. I&apos;m actively building out a
              portfolio that shows I can turn all of that into real projects.
            </p>
          </div>

          <div className="card">
            <h2>Current Stack</h2>
            <ul className="skill-list">
              {grouped.language.map((skill) => (
                <li key={skill.id} className="skill-item">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-meta">
                    {skill.level === "confident" && "Pretty dialed in · "}
                    {skill.level === "comfortable" && "Comfortable using it · "}
                    {skill.level === "learning" && "Actively learning · "}
                    {getYearsOfExperience(skill)}{" "}
                    {getYearsOfExperience(skill) === 1 ? "year" : "years"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid-two">
          <div className="card">
            <h2>Frontend & Tools</h2>
            <ul className="pill-list">
              {grouped.frontend.map((skill) => (
                <li key={skill.id}>{skill.name}</li>
              ))}
              {grouped.tool.map((skill) => (
                <li key={skill.id}>{skill.name}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>What I&apos;m building toward</h2>
            <p>
              Short term: become the person on the team who can jump into messy
              front-end code and clean it up without breaking everything.
              Medium term: move deeper into software engineering roles where I&apos;m
              designing systems, not just patching bugs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
