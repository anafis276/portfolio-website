import React from "react";
import ScrollReveal from "../components/ScrollReveal";
import evangdi from "../assets/img/portfolio_project_images/evangdi_forum.jpg";
import netflix from "../assets/img/portfolio_project_images/netflix.jpg";

const projectData = [
  { title: "Evangdi Forum", image: evangdi, description: "Community discussion platform built with React, Node.js, MySQL.", link: "https://evangdi-forum.netlify.app" },
  { title: "Netflix Clone", image: netflix, description: "Movie streaming front-end built with React and TMDB integration.", link: "https://anafis-evangdi-project.netlify.app" }
];

const Projects = () => (
  <section style={{ maxWidth: 1000, margin: "0 auto", padding: "2rem" }}>
    <h1 style={{ textAlign: "center" }}>My Projects</h1>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", marginTop: "1.5rem" }}>
      {projectData.map((p, i) => (
        <ScrollReveal key={i} delay={0.15 * i}>
          <article style={{ border: "1px solid #ddd", borderRadius: 12, overflow: "hidden", boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
            <img src={p.image} alt={p.title} style={{ width: "100%", height: 220, objectFit: "cover" }} />
            <div style={{ padding: "1rem" }}>
              <h3>{p.title}</h3>
              <p style={{ margin: "0.5rem 0" }}>{p.description}</p>
              <a href={p.link} target="_blank" rel="noreferrer" style={{ color: "var(--primary)", fontWeight: 600 }}>View Live</a>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default Projects;
