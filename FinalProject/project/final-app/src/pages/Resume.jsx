// src/pages/Resume.jsx

const ResumePage = () => {
    return (
        <section className="section page resume-page">
            <h1>Resume</h1>
            <p className="lead">
                This is the web version of my resume. It hits the main points: what I do
                now, what I&apos;m studying, and the tech I&apos;m working with.
            </p>

            <a
                className="btn secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
            >
                View full resume (PDF)
            </a>

            {/* Summary */}
            <section className="resume-section">
                <h2>Summary</h2>
                <p>
                    Member-focused professional transitioning into software engineering.
                    I work full-time at Navy Federal Credit Union helping members with
                    their finances while completing a master&apos;s in Software
                    Engineering. I like building clear, straightforward web apps that feel
                    calm to use—even when the user is stressed.
                </p>
            </section>

            {/* Skills */}
            <section className="resume-section">
                <h2>Technical Skills</h2>
                <div className="resume-grid">
                    <div>
                        <h3>Languages & Frameworks</h3>
                        <ul className="list">
                            <li>HTML5 / CSS3 (Flexbox, Grid, responsive layouts)</li>
                            <li>JavaScript (ES6+)</li>
                            <li>TypeScript</li>
                            <li>React & React Router</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Tools & Workflow</h3>
                        <ul className="list">
                            <li>Git & GitHub</li>
                            <li>VS Code</li>
                            <li>REST APIs, JSON</li>
                            <li>Basic cloud concepts (Azure / web hosting)</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="resume-section">
                <h2>Experience</h2>
                <article className="resume-item">
                    <header>
                        <h3>Personal Finance Specialist II</h3>
                        <p className="meta">Navy Federal Credit Union · Full-time</p>
                    </header>
                    <ul className="list">
                        <li>
                            Work one-on-one with members on budgeting, hardship assistance,
                            and payment plans.
                        </li>
                        <li>
                            Explain complex decisions in plain language so members understand
                            what&apos;s happening and why.
                        </li>
                        <li>
                            Use internal tools and data to find options that balance member
                            needs and business rules.
                        </li>
                    </ul>
                </article>
            </section>

            {/* Education */}
            <section className="resume-section">
                <h2>Education</h2>
                <ul className="list">
                    <li>
                        <strong>
                            M.S. in Software Engineering / Software Development (in progress)
                        </strong>{" "}
                        – Boston University MET
                    </li>
                    <li>
                        Coursework includes web application development, data structures,
                        software design, and cloud-related topics.
                    </li>
                </ul>
            </section>
        </section>
    );
};

export default ResumePage;
