import React from "react";
import { motion } from "framer-motion";
import styles from "./ProfileSection.module.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from "react-icons/fa";
import profileImg from "../../assets/images/profile.jpg";
import resumeFile from "../../assets/files/Anafis_Bayisa_Resume.pdf";

const ProfileSection = () => {
  return (
    <section className={styles.profile}>
      <motion.div className={styles.imageContainer} initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <img src={profileImg} alt="Anafis Bayisa" className={styles.image} />
      </motion.div>

      <motion.div className={styles.info} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 }}>
        <h1>Anafis Bayisa</h1>
        <h3>Site Engineer | Web Developer</h3>
        <p>Passionate about combining engineering precision with creative web development. Skilled in React, Node.js, and modern full-stack tools.</p>

        <div className={styles.socials}>
          <a href="https://github.com/anafis276" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
          <a href="https://linkedin.com/in/Anafis-Bayisa" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
          <a href="mailto:anafisbayisa006@gmail.com"><FaEnvelope /> Email</a>
          <a href={resumeFile} download><FaFileDownload /> Download CV</a>
        </div>
      </motion.div>
    </section>
  );
};export default ProfileSection;
