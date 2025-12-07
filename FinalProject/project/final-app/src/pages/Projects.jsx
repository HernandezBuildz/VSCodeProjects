// src/pages/Projects.jsx
import { useState } from "react";
import { projects, getProjectsByTech, getPrimaryTechStack } from "../lib/profileData";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const techFilters = ["All", ...getPrimaryTechStack()];
  const visibleProjects =
    activeFilter === "All" ? projects : getProjectsByTech(activeFilter);

  return (
    <section className="page projects-page">
      <div className="section">
        <h1>Projects</h1>
        <p className="lead">
          These are the bigger course projects I worked on this term. Each one
          focuses on a different slice of the stack: React, TypeScript, plain
          JavaScript, and layout with HTML/CSS.
        </p>

        <div className="filter-row">
          <span className="filter-label">Filter by tech:</span>
          <div className="filter-chips">
            {techFilters.map((tech) => (
              <button
                key={tech}
                type="button"
                className={
                  tech === activeFilter ? "filter-chip filter-chip--active" : "filter-chip"
                }
                onClick={() => setActiveFilter(tech)}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="card project-card">
              <h2>{project.name}</h2>
              <p>{project.shortDescription}</p>
              <ul className="tag-row">
                {project.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              {project.isCourseProject && (
                <p className="project-meta">Built as part of CS601 coursework.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
