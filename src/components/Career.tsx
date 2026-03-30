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
                <h4>Software Developer</h4>
                {/* <h5></h5> */}
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Crafting high-performance digital solutions—from custom web and mobile applications to scalable e-commerce platforms, on-demand delivery systems, enterprise office tools, and intelligent face recognition technologies—leveraging modern architectures and cutting-edge tech stacks to deliver seamless, secure, and client-focused experiences.

            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Could Engineer &amp; Data Engineer</h4>
                {/* <h5>Digital Marketing &amp; Content</h5> */}
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Designing and optimizing scalable cloud infrastructures and data ecosystems—building resilient pipelines, real-time data processing systems, and secure data warehouses—while leveraging modern cloud platforms and big data technologies to transform raw data into actionable insights and high-impact business solutions.

            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Electronics &amp; Telecommunication Engineering</h4>
                <h5>Sardar Patel Institute of Technology (S.P.I.T.) , Mumbai, India</h5>
              </div>
              <h3>2021-25</h3>
            </div>
            <p>
              Building a strong foundation in Electronics, IOT, Cybersecurity and computer science while applying concepts
              in real-world projects that combine software engineering, AI, and
              practical problem solving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
