import React from "react";

function Contact() {
  return (
    <section className="contact-page">
      <h2>Get in Touch</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Tell me about your event..." required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;
