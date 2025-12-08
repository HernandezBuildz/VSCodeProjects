# React + Vite

# CS601 Final Project – Michael Hernandez Portfolio

This is my final project for **MET CS 601 – Web Application Development**.  
It’s a small but real portfolio site built with **React**, **TypeScript**, and **modern HTML/CSS**, showing the skills I picked up this term.

The topic is me: my background, skills, coursework, and a few projects I’ve built along the way.

---

## Live Demo & Repo

- **Live site:** [https://your-netlify-site-name.netlify.app  ](https://cs601finalprojecthernandez.netlify.app/)
- **GitHub repo:** https://github.com/HernandezBuildz/VSCodeProjects

(If these change later, I’ll update them here.)

---

## What this site includes

The app is a single-page application (SPA) with client-side routing. Main pages:

- **Home**  
  Quick intro, what I’m working on, and why this site exists (CS601 final + real portfolio starter).

- **About**  
  Short biography plus a focused breakdown of my tech stack:
  - HTML5 / semantic markup  
  - CSS3 (Flexbox, Grid, responsive layouts)  
  - JavaScript (ES6+)  
  - TypeScript  
  - React + React Router  
  - Python and Java coursework mentioned as part of my overall path

- **Projects**  
  Overview of several course-style projects:
  - React inventory manager
  - TypeScript country data viewer
  - Responsive layout work
  - JavaScript mini-apps focused on DOM and usability

- **Skills**  
  Backed by a small **TypeScript module** that models skills with levels, categories, and tags.  
  On the page you can:
  - Filter skills by category
  - See level and usage notes
  - This is where the TS logic is surfaced in the UI.

- **Resume**  
  Web-friendly version of my resume (education, skills, experience) plus:
  - A direct link to a full **PDF** resume (`public/resume.pdf`) so it’s actually useful outside this class too.

- **Gallery**  
  A real photo gallery, implemented as a **carousel**:
  - One photo at a time (cruise, computer setup, football, etc.)
  - Captions for each image
  - Arrow buttons to move back/forward
  - Dots to jump directly to a specific photo

- **Contact**  
  Simple contact form with:
  - Name, email, message fields
  - Front-end validation via HTML5 attributes  
  - Currently shows a “demo only” alert on submit, but is structured so it can be wired to a backend or Netlify Forms later.

- **404 / Not Found**  
  Basic fallback route for invalid URLs with a link back home.

---

## Tech Stack

- **Frontend framework:** React (Vite)
- **Routing:** React Router (`BrowserRouter`, `Routes`, `Route`, `NavLink`)
- **Languages:**
  - HTML5 (via JSX and semantic structure)
  - CSS3 (custom, no frameworks)
  - JavaScript (ES6+)
  - TypeScript (used in `/src/lib/profileData.ts` to model skills data)
- **Bundler/dev server:** Vite
- **Version control:** Git + GitHub
- **Hosting:** Netlify (static build + SPA routing)

---

## How this meets CS601 requirements

The project is designed to explicitly hit the list from the assignment:

- **Web languages / HTML5**  
  All pages use semantic HTML elements (sections, headings, lists, forms, etc.) through JSX. The layout is clean and structured for accessibility and maintainability.

- **CSS3**  
  - Custom CSS in `src/index.css`, `src/App.css`, and `src/pages/Gallery.css`.  
  - Uses **Flexbox** and **CSS Grid** for responsive layout.  
  - Works well on desktop and mobile-sized screens.

- **JavaScript**  
  - React components and event handlers (buttons, form submission, gallery navigation).  
  - State handling for the gallery carousel and skill filtering.

- **TypeScript**  
  - `src/lib/profileData.ts` defines typed data structures for skills.  
  - The Skills page consumes this typed data to render and filter skills in a safe, predictable way.

- **React**  
  - Core of the app: multiple React components for pages, layout, nav, and footer.  
  - React Router for client-side navigation between 5+ content pages.

- **Web page layout and design**  
  - Shared layout component (`AppLayout`) for header, nav, main content, and footer.  
  - Sticky nav, card-based sections, and consistent spacing.  
  - Dark theme with accent color to make the site feel modern and cohesive.

- **Document Object Model (DOM)**  
  - React components render and update the DOM dynamically.  
  - Forms, buttons, and interactive filters demonstrate DOM interaction through React (event handlers instead of manual `document.querySelector` calls).

- **Website usability**  
  - Clear navigation at the top of every page.  
  - Active states for the current route via `NavLink`.  
  - Logical page structure, readable typography, and responsive layout.  
  - Contact form uses labels, required fields, and HTML5 validation types.

- **Project management for web design and development**  
  - Version-controlled with Git.  
  - Hosted on GitHub in a dedicated project folder with a README.  
  - Deployed to Netlify for a public, shareable URL.  
  - Uses a modern build tool (Vite) and a reasonably clean project structure.

---

## Project Structure

Key folders and files:

```text
final-app/
  public/
    gallery/
      cruise1.jpg
      cruise2.jpg
      computer.jpg
      football.jpg
    resume.pdf
    vite.svg
    _redirects         # SPA routing support on Netlify (if present)
  src/
    components/
      AppLayout.jsx
      Navbar.jsx
      Footer.jsx
    lib/
      profileData.ts   # TypeScript data for skills
    pages/
      HomePage.jsx
      About.jsx
      Projects.jsx
      Skills.jsx
      Resume.jsx
      Gallery.jsx
      Contact.jsx
      NotFoundPage.jsx
    App.jsx
    main.jsx
    index.css
    App.css
  package.json
  vite.config.js
