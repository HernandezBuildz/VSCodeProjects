// src/pages/NotFoundPage.jsx
import { NavLink } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="section page not-found-page">
      <h1>Page not found</h1>
      <p className="lead">
        Either I haven&apos;t built this page yet or the link is wrong. Let&apos;s
        get you back home.
      </p>
      <NavLink to="/" className="btn secondary">
        Go home
      </NavLink>
    </section>
  );
};

export default NotFoundPage;
