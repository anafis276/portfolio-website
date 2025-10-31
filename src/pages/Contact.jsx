import React from "react";

const Contact = () => (
  <section style={{ maxWidth: 700, margin: "0 auto", padding: "2rem" }}>
    <h1 style={{ textAlign: "center" }}>Contact</h1>
    <form style={{ display: "grid", gap: "0.8rem", marginTop: "1rem" }}>
      <input placeholder="Your Name" required style={{ padding: "0.6rem" }} />
      <input placeholder="Your Email" type="email" required style={{ padding: "0.6rem" }} />
      <textarea placeholder="Message" rows="5" style={{ padding: "0.6rem" }} />
      <button type="submit" style={{ padding: "0.6rem", background: "var(--primary)", color: "#fff", border: "none" }}>Send</button>
    </form>
  </section>
);

export default Contact;
