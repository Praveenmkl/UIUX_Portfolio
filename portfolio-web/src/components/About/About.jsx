import { resolveAssetByKeyword } from "../../utils/assets.js";
import AboutToolIcon from "./AboutToolIcon.jsx";
import EducationCrest from "./EducationCrest.jsx";
import "./About.css";
import reactIcon from "../../assets/react.webp";
import htmlIcon from "../../assets/html5.webp";
import cssIcon from "../../assets/css3.webp";
import javascriptIcon from "../../assets/javascript.webp";
import nodeIcon from "../../assets/nodejs.webp";
import expressIcon from "../../assets/express.webp";
import nextIcon from "../../assets/nextjs.webp";
import aboutPortrait from "../../assets/praveen-about-portrait.webp";
import signature from "../../assets/signature.webp";

const ABOUT_CONTENT = {

  lead: "Designing thoughtful digital experiences.",
  overview: [
    "I'm Praveen, a UI/UX designer with a background in software engineering and a passion for creating intuitive, meaningful digital experiences.",
    "With experience in full-stack development and graphic design, I bring both creative thinking and technical understanding to the design process. I focus on building user-centered interfaces that are visually refined, accessible, and practical to implement.",
    "I'm continuously developing my expertise in user research, interaction design, and design systems, with the goal of creating digital products that solve real problems.",
  ],
  skills: [
    "UI/UX Design",
    "Product Design",
    "Design Systems",
    "User Research & User Flows",
    "Wireframing & Prototyping",
  ],
  tools: [
    {
      id: "figma",
      name: "Figma",
      icon: resolveAssetByKeyword("figma"),
    },
    {
      id: "photoshop",
      name: "Adobe Photoshop",
      icon: resolveAssetByKeyword("photoshop"),
    },
    {
      id: "illustrator",
      name: "Adobe Illustrator",
      icon: resolveAssetByKeyword("illustrator"),
    },
    {
      id: "framer",
      name: "Framer",
      icon: resolveAssetByKeyword("framer"),
    },
  ],
  developmentTools: [
    "React", "Next.js", "JavaScript", "HTML5", "CSS3", "Node.js",
  ],
  education: [
    {
      degree: "Bachelor of Information and Communication Technology",
      institution: "University of Kelaniya, Faculty of Computing & Technology",
      period: "2022 – Present",
      crest:
        resolveAssetByKeyword("kelaniya") || resolveAssetByKeyword("uok"),
    },
  ],
};

const DEVICON_CLASS = {
  "JavaScript": "devicon-javascript-plain colored",
  "Node.js": "devicon-nodejs-plain-wordmark colored",
  "Express.js": "devicon-express-original colored",
  "MongoDB": "devicon-mongodb-plain colored",
  "MySQL": "devicon-mysql-plain-wordmark colored",
  "HTML5": "devicon-html5-plain-wordmark colored",
  "CSS3": "devicon-css3-plain-wordmark colored",
  "Postman": "devicon-postman-plain colored",
  "Git": "devicon-git-plain colored",
  "Java": "devicon-java-plain-wordmark colored",
};
const DEVICON_IMAGE = {
  "React": reactIcon,
  "JavaScript": javascriptIcon,
  "HTML5": htmlIcon,
  "CSS3": cssIcon,
  "Node.js": nodeIcon,
  "Express.js": expressIcon,
  "Next.js": nextIcon,
};

/**
 * Dedicated About route page structured into Overview, Skills, Tools, and Education.
 */
export default function About() {
  return (
    <section
      className="shell page-section about-section"
      aria-labelledby="about-heading"
    >
      <h1 id="about-heading" className="sr-only">
        About
      </h1>

      <div className="page-divider" aria-hidden="true" />

      <div className="about-stack">
        <section className="about-block" aria-labelledby="about-overview-title">
          <div className="about-intro">
            <div className="about-intro-copy">
              <h2 id="about-overview-title" className="about-heading about-heading--lead">
                About Me
              </h2>
              <p className="about-lead">{ABOUT_CONTENT.lead}</p>
              <div className="about-overview-copy">
                {ABOUT_CONTENT.overview.map((paragraph) => (
                  <p key={paragraph} className="about-paragraph">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="about-signoff">
                <img className="about-signature" src={signature} alt="Praveen Kalansooriya signature" />
                <p className="about-signoff-name">Praveen Kalansooriya</p>
                <p className="about-signoff-role">UI/UX Design Intern</p>
              </div>
            </div>
            <figure className="about-portrait">
              <img
                className="about-portrait-img"
                src={aboutPortrait}
                alt="Praveen Kalansooriya"
                width="1200"
                height="1600"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        <section className="about-block" aria-labelledby="about-skills-title">
          <h2 id="about-skills-title" className="about-heading">
            Skills
          </h2>
          <ul className="about-skills-list">
            {ABOUT_CONTENT.skills.map((skill) => (
              <li key={skill} className="about-skill-pill">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section className="about-block" aria-labelledby="about-tools-title">
          <h2 id="about-tools-title" className="about-heading">
            Tools
          </h2>
          <ul className="about-tools-row">
            {ABOUT_CONTENT.tools.map((tool) => (
              <li key={tool.id} className="about-tool-item">
                <AboutToolIcon
                  id={tool.id}
                  name={tool.name}
                  image={tool.icon}
                />
                <span className="about-tool-label">{tool.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-block" aria-labelledby="about-devtools-title">
          <h2 id="about-devtools-title" className="about-heading">
            Development Stack
          </h2>
          <div className="about-devtools-content">
            <p className="about-devtools-intro">
              My software engineering background helps me understand how design decisions translate into real products, enabling effective collaboration between design and development.
            </p>
            <ul className="about-devtools-grid">
              {ABOUT_CONTENT.developmentTools.map((tool) => (
                <li className="about-devtool" key={tool}>
                  <span className="about-devtool-icon" aria-hidden="true">
                    {DEVICON_IMAGE[tool] ? <img className={`${tool === "HTML5" || tool === "CSS3" ? "about-devtool-image about-devtool-image--code" : "about-devtool-image"}${tool === "HTML5" || tool === "CSS3" ? " about-devtool-image--raised" : ""}`} src={DEVICON_IMAGE[tool]} alt="" /> : <i className={tool === "React" ? "devicon-react-original colored about-devtool-react" : tool === "Next.js" ? "devicon-nextjs-plain colored" : DEVICON_CLASS[tool]} />}
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="about-block"
          aria-labelledby="about-education-title"
        >
          <h2 id="about-education-title" className="about-heading">
            Education
          </h2>
          <div className="about-education-list">
            {ABOUT_CONTENT.education.map((entry) => (
              <article key={entry.degree} className="about-education-item">
                <EducationCrest
                  crest={entry.crest}
                  institution={entry.institution}
                />
                <div className="about-education-meta">
                  <h3 className="about-education-degree">{entry.degree}</h3>
                  <p className="about-education-school">{entry.institution}</p>
                  <p className="about-education-dates">{entry.period}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
