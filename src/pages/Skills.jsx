import React from "react";
import ScrollReveal from "../components/ScrollReveal";

const Skills = () => (
  <section style={{ maxWidth: 900, margin: "0 auto", padding: "2rem" }}>
    <h1 style={{ textAlign: "center" }}>Skills</h1>
    <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
      {["HTML5","CSS3","JavaScript","React","MySQL"].map((s, i) => (
        <ScrollReveal key={s} delay={0.1 * i}>
          <div style={{ padding: "1rem 1.2rem", borderRadius: 8, border: "1px solid #eee", minWidth: 160, textAlign: "center" }}>
            <h3>{s}</h3>
          </div>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default Skills;
