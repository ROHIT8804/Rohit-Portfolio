import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI Developer</h4>
                <h5>NESL ASSET DATA LIMITED</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed enterprise apps using Angular, React, and Node.js. Optimized UI architecture with reusable components. Designed scalable state management via NgRx and Redux.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer</h4>
                <h5>WATTMONK TECHNOLOGIES PVT LTD</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built Wattmonk AI PWA integrating PayPal & Firebase. Implemented modular Angular and React architectures with Node.js APIs. Wrote tests using Mocha and Jasmine.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Angular Developer</h4>
                <h5>AGPAYTECH SOFTWARE SOLUTIONS</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Developed fintech applications with secure Angular frontends and Node.js REST APIs. Implemented account linking, JWT authentication, and role-based access control.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Career Gap</h4>
                <h5>Skill Development</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Took time to upskill and focus on advanced frontend technologies and data structures before rejoining the workforce.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Trainee Software Engineer</h4>
                <h5>ACESOCLOUD SOFTWARE SOLUTIONS</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Developed frontend modules using AngularJS and Angular 8. Improved UI performance and fixed production bugs. Contributed to ML project.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
