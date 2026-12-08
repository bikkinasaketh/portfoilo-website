import React from "react";
import "./home.css";
import heroImg from "../images/host.jpg";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="hero card-base">
        {/* Left Section (Image) */}
        <div className="hero-left">
          <img
            src={heroImg}
            alt="Bikkina Bhuvan Saketh"
            className="hero-img"
          />
        </div>

        {/* Right Section (Content) */}
        <div className="hero-right">
          <div className="pill-group">
            <span className="pill">Full Stack Web Developer</span>
            <span className="pill">Python Full Stack Web Developer</span>
          </div>

          <h1>Bikkina Bhuvan Saketh</h1>

          <p>
            Full-stack developer specializing in the MERN stack (MongoDB,
            Express.js, React, Node.js) and Python web development. Certified in
            JavaScript (Pearson) and Database Foundations (Oracle), with a
            strong focus on clean code and responsive, modern web applications.
          </p>

          {/* Buttons */}
          <div className="hero-actions">
            <a href="#contact" className="btn">Contact Me</a>
            <a href="#experience" className="btn ghost">Experience</a>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="social-icon" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub className="social-icon" />
            </a>
            <a
              href="mailto:sakethbikkina663@gmail.com"
              aria-label="Gmail"
            >
              <SiGmail className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
