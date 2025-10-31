import { Link } from "react-router-dom";
import { FaHome, FaProjectDiagram, FaCode, FaPhone, FaFileDownload } from "react-icons/fa";

const Navbar = () => (
  <nav style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "#f0f0f0" }}>
    <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><FaHome /> Home</Link>
    <Link to="/projects" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><FaProjectDiagram /> Projects</Link>
    <Link to="/skills" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><FaCode /> Skills</Link>
    <Link to="/contact" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><FaPhone /> Contact</Link>
    <Link to="/resume" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}><FaFileDownload /> Resume</Link>
  </nav>
);export default Navbar;
