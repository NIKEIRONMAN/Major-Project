import React from "react";
import image from "../images/aboutimg.jpg";

const AboutUs = () => {
  return (
    <>
      <section className="container" id="about">
        <p className="about-kicker">WHY CAREBRIDGE</p>
        <h2 className="page-heading about-heading">
          Care management, made simple.
        </h2>
        <div className="about">
          <div className="hero-img">
            <img
              src={image}
              alt="Healthcare professional ready to support a patient"
            />
          </div>
          <div className="hero-content">
            <p>
              CareBridge brings your healthcare experience together. Discover
              experienced doctors, book appointments, and keep track of your
              care in one reliable place. We make it easier for patients and
              providers to stay connected at every step.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
