// src/pages/Contact.jsx
import React from "react";

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Grab the values from the form
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    // Build the email pieces
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    // This will open the user’s default mail client with everything filled in
    window.location.href = `mailto:mjhernandez21158@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section page contact-page">
      <h1>Contact</h1>
      <p className="lead">
        If you&apos;d like to talk about junior dev roles, internal
        opportunities, or just nerd out about projects, this is where you reach
        me.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" type="text" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            rows="4"
            placeholder="Tell me what you're working on..."
            required
          />
        </label>
        <button type="submit" className="btn primary">
          Send message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
