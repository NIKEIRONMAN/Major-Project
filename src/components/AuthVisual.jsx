import React from "react";
import { FaUser, FaUserMd } from "react-icons/fa";
import image from "../images/heroimg.jpg";

const AuthVisual = () => {
  return (
    <aside className="auth-visual">
      <img
        src={image}
        alt="Doctor wearing a medical mask and protective eyewear"
      />
      <div className="auth-visual-care-card">
        <div className="auth-visual-care-avatars" aria-hidden="true">
          <span><FaUserMd /></span>
          <span><FaUser /></span>
        </div>
        <div>
          <strong>Care, together</strong>
          <span>Doctor + patient</span>
        </div>
      </div>
      <div className="auth-visual-content">
        <span className="auth-visual-kicker">CAREBRIDGE / CONNECTED CARE</span>
        <h2>Healthcare that keeps you moving forward.</h2>
        <p>
          Find trusted doctors, manage appointments, and keep your care journey
          organized in one place.
        </p>
        <span className="auth-visual-note">
          <span aria-hidden="true">✓</span> Care, connected around you
        </span>
      </div>
    </aside>
  );
};

export default AuthVisual;
