import React from "react";
import resumeFile from "../assets/files/Anafis_Bayisa_Resume.pdf";

const Resume = () => (
  <section style={{ maxWidth: 900, margin: "2rem auto", padding: "2rem", textAlign: "center" }}>
    <h1>Resume</h1>
    <p>You can download or view the placeholder resume below:</p>
    <div style={{ marginTop: "1rem" }}>
      <a href={resumeFile} download style={{ padding: "0.6rem 1rem", background: "var(--primary)", color: "#fff", borderRadius: 6, textDecoration: "none" }}>Download Resume</a>
    </div>
    <div style={{ marginTop: "1.5rem" }}>
      <iframe src={resumeFile} title="Resume" style={{ width: "100%", height: 560, border: "1px solid #ddd", borderRadius: 8 }} />
    </div>
  </section>
);

export default Resume;
