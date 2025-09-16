import React from "react";
import empowerImage from "../assets/images/bg/empower.png";
import powerOne from "../assets/images/icon/power-1.png";
import powerTwo from "../assets/images/icon/power-2.png";
import powerThree from "../assets/images/icon/power-3.png";
import powerFour from "../assets/images/icon/power-4.png";

const empowerCards = [
  {
    id: 1,
    img: powerOne,
    title: "Blockchain Infrastructure",
    description: `MetaFusion Labs is a blockchain solutions company officially registered in Panama, serving as the parent organization behind the ECM Ecosystem.`,
    extraClass: "single-empower-card-1",
  },
  {
    id: 2,
    img: powerTwo,
    title: "Ensure Accessibility",
    description: `Make Web3 tools and platforms easy to use and available to everyone—businesses and individuals alike.`,
  },
  {
    id: 3,
    img: powerThree,
    title: "Bridge Finance & Comm-erce",
    description: `Develop robust systems capable of supporting large-scale dece-ntralized applications.`,
    extraClass: "single-empower-card-3",
  },
  {
    id: 4,
    img: powerFour,
    title: "Champion Decentralization",
    description: `Promote transparent, decentralized technologies that empower users and remove centralized control.`,
  },
];

export default function EmpowerArea() {
  return (
    <section className="empower-area section-link" id="about">
      <div className="ellipse ellipse-3"></div>
      <div className="dots-background dotsBackground"></div>

      {/* lottifile loading animation start  */}
      <div id="lottie-empower"></div>
      {/* lottifile loading animation End  */}

      <div className="container empower-container">
        <div className="empower-content">
          <div className="row empower-top">
            {/* 1.single item start   */}
            <div className="col-lg-6 col-xl-6">
              <div className="empower-head-text text-center text-lg-start">
                <h2>Empowering the Future of Blockchain</h2>
                <p>
                  MetaFusion Labs is a blockchain solutions company officially
                  registered in Panama, serving as the parent organization
                  behind the ECM Ecosystem. With a strong focus on developing
                  decentralized infrastructure, MetaFusion Labs partners
                  strategically with BlockVerse Solutions LLC—an industry leader
                  in token issuance and blockchain development—to deliver
                  scalable, innovative Web3 solutions.
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-xl-5">
              <div className="logo-thumbnails">
                <div className="logo-thumbnails-set" id="target-box"></div>
              </div>
              <div className="empower-image-flip d-block d-xl-none">
                <img src={empowerImage} alt="image" />
              </div>
            </div>
            {/* 1.single item End   */}
          </div>

          <div className="empower-bottom">
            <div className="row g-5">
              {empowerCards.map((card) => (
                <div key={card.id} className="col-md-6 col-xl-3">
                  <div
                    className={`single-empower-card ${card.extraClass || ""}`}
                  >
                    <div className="d-flex mb-4 mb-md-0 flex-md-column gap-3 align-items-center align-items-md-start">
                      <img
                        className="empower-icon"
                        src={card.img}
                        alt="empower-icon"
                      />
                      <h3 className="p-0 pt-md-3 pb-md-3">{card.title}</h3>
                    </div>
                    <p>{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
