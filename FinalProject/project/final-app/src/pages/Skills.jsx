function Skills() {
  const skillGroups = [
    {
      title: "Core Web Languages",
      items: ["HTML5", "CSS3 (Flexbox & Grid)", "Vanilla JavaScript"],
    },
    {
      title: "Frameworks & Tools",
      items: ["React", "React Router", "Vite", "Git & GitHub"],
    },
    {
      title: "Programming & Concepts",
      items: ["TypeScript basics", "State & props in React", "Component-based architecture"],
    },
    {
      title: "Professional Skills",
      items: ["Problem solving with real member issues", "Communication & documentation", "Time management while working and studying"],
    },
  ];

  return (
    <section className="page">
      <h1 className="page-title">Skills</h1>
      <p className="page-intro">
        This course forced me to get hands-on with the full front-end stack,
        not just copy tutorials. Here’s a quick snapshot of what I’ve actually
        touched while building assignments and this final project.
      </p>

      <div className="grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="card">
            <h2 className="card-title">{group.title}</h2>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
