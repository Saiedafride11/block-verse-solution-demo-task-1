import React from "react";

import iconOne from "../assets/images/icon/1.png";
import iconTwo from "../assets/images/icon/2.png";
import iconThree from "../assets/images/icon/3.png";
import iconFour from "../assets/images/icon/4.png";
import iconFive from "../assets/images/icon/5.png";
import iconSix from "../assets/images/icon/6.png";
import lineImage from "../assets/images/bg/line.png";
import { Link } from "react-router-dom";

const ecosystemIcons = [
  iconOne,
  iconTwo,
  iconThree,
  iconFour,
  iconFive,
  iconSix,
];

export default function HeroArea() {
  return (
    <section className="hero-area section-link" id="home-section">
      <div className="ecosystem-icon-animation">
        {ecosystemIcons.map((icon, index) => (
          <div
            key={icon}
            className={`ecosystem-icon ecosystem-icon-${index + 1}`}
          >
            <img src={icon} alt={`image-${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="ellipse ellipse-1"></div>
      <div className="ellipse ellipse-2"></div>
      <div className="toplight">
        <span className="small-shadow"></span>
      </div>
      <div className="hero-line hero-line1">
        <img src={lineImage} alt="img" />
      </div>
      <div className="hero-line hero-line2">
        <img src={lineImage} alt="img" />
      </div>
      <div className="dots-background dotsBackground"></div>
      <div className="hero-card hero-card1">
        <h3>ECM Holders</h3>
        <p>20,153</p>
      </div>
      <div className="hero-card hero-card2">
        <h3>Total ECM Sold</h3>
        <p>20,153</p>
      </div>
      <div className="container">
        <div className="hero-content">
          {/* Hero Title animation start */}
          <div className="style-2">
            <div className="row">
              <div className="col-xxl-10 offset-xxl-1 col-lg-10 offset-lg-1">
                <div className="hero-title reveal-wrapper">
                  <h1>
                    Architecting the Future of Digital Commerce MetaFusion Labs
                  </h1>
                </div>
              </div>
            </div>
          </div>
          {/* Hero Title animation start   */}
          {/* Hero Title animation start   */}
          <div className="style-3">
            <div className="row">
              <div className="col-lg-8 offset-lg-2">
                <div className="hero-title reveal-wrapper">
                  <p className="text-center mt-5">
                    Powering ECM Coin and its ecosystem—delivering scalable,
                    low-cost, blockchain infrastructure for e-commerce, trading
                    and beyond.
                  </p>
                </div>
              </div>
            </div>
            <div className="hero-btn-wrapper position-relative mt-5">
              <Link to="/" className="hero-btn">
                <div className="light-particle"></div>
                <div className="light-particle"></div>
                <div className="light-particle"></div>
                <span>
                  Start Exploring
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
