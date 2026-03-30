import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Import images so Vite can bundle them correctly for production
import mockFreeImg from "../assets/mock-free-api.png";
import goldErpImg from "../assets/gold-erp.png";
import dtcAdminImg from "../assets/dtc-admin.png";
import officeTimeImg from "../assets/office-time-management.png";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    id: 1,
    name: "IIT Bombay (SINE, Acuradyne)",
    category: "SDE Internship / Cloud & Backend Engineering",
    tools: "FastAPI, Docker, AWS EC2, AWS AMI, AWS Route 53, AWS Elastic IP, NGINX, Firebase Realtime Database, GitHub Actions, Python",
    image: mockFreeImg,
    link: "https://www.acuradyne.com/",
  },
  {
    id: 2,
    name: "Whatignitessp (SPark) SPIT",
    category: "Managing Editor",
    tools: "Canva, Adobe Photoshop,Social Media Management",
    image: goldErpImg,
    link: "https://spark.spit.ac.in/",
  },
  // {
  //   id: 3,
  //   name: "DTC Admin Panel",
  //   category: "Admin Dashboard",
  //   tools: "React, TypeScript, REST APIs, Protected Routes",
  //   image: dtcAdminImg,
  //   link: "https://dtc-admin.netlify.app/",
  // },
  // {
  //   id: 4,
  //   name: "Face Recognition Admin",
  //   category: "AI-based Attendance / Access Dashboard",
  //   tools: "React, Face Recognition API, Charts, Responsive UI",
  //   image: officeTimeImg,
  //   link: "https://admin-face-recogniton.vercel.app/dashboard",
  // },
];

const Work = () => {
  useGSAP(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.id}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
