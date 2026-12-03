import React from "react";
import image from "../images/heroimg.jpg";
import "../styles/hero.css";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">
          HEALTHCARE MANAGEMENT <span aria-hidden="true">/ 01</span>
        </span>
        <h1>
          Better care, <span>connected.</span>
        </h1>
        <p>
          Find trusted doctors, manage appointments, and keep your healthcare
          journey organized in one connected place.
        </p>
        <div className="hero-actions">
          <Link className="btn" to="/doctors">
            Find a doctor <span aria-hidden="true">↗</span>
          </Link>
          <Link className="hero-secondary-link" to="/register">
            Create an account <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="hero-trust">
          <span className="hero-trust-mark" aria-hidden="true">✓</span>
          Your care and appointments, all in one place
        </div>
      </div>
      <div className="hero-img">
        <span className="hero-image-index">CB <span> / 01</span></span>
        <img
          src={image}
          alt="Doctor ready to help you find the right care"
        />
        <div className="hero-image-note">
          <span className="hero-note-mark" aria-hidden="true">CB</span>
          <span>
            <strong>Your health, better connected.</strong>
            <small>Care and appointments, together.</small>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
