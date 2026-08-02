import React from "react";
import { Col, Row } from "react-bootstrap";
import Python from "../../Assets/TechIcons/Python.svg";
import Java from "../../Assets/TechIcons/Java.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";

const skillGroups = [
  {
    heading: "Machine Learning",
    skills: ["Scikit-Learn", "TensorFlow", "Deep Learning", "Ensemble Learning", "EDA"],
  },
  {
    heading: "Generative AI",
    skills: ["NLP", "Transformers", "RAG", "LLM"],
  },
  {
    heading: "Data Tools",
    skills: ["Pandas", "NumPy", "Excel (Advanced)", "Power BI (Advanced)"],
  },
  {
    heading: "Databases",
    skills: ["MySQL", "MongoDB", "SQL", "NoSQL"],
  },
  {
    heading: "Web Technologies",
    skills: ["HTML", "CSS", "Bootstrap", "Flask", "Django"],
  },
];

function Techstack() {
  return (
    <>
      <Row style={{ justifyContent: "center", paddingBottom: "20px" }}>
        <Col xs={4} md={2} className="tech-icons">
          <img src={Python} alt="Python" />
          <div className="tech-icons-text">Python</div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <img src={Java} alt="Java" />
          <div className="tech-icons-text">Java (Basic)</div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <img src={SQL} alt="SQL" />
          <div className="tech-icons-text">MySQL</div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <img src={Mongo} alt="MongoDB" />
          <div className="tech-icons-text">MongoDB</div>
        </Col>
        <Col xs={4} md={2} className="tech-icons">
          <img src={Git} alt="Git" />
          <div className="tech-icons-text">Git</div>
        </Col>
      </Row>

      {skillGroups.map((group) => (
        <Row
          key={group.heading}
          style={{ justifyContent: "center", paddingBottom: "26px" }}
        >
          <Col md={10}>
            <h3
              style={{
                fontSize: "1.1em",
                textAlign: "center",
                paddingBottom: "12px",
              }}
            >
              <span className="purple">{group.heading}</span>
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "10px",
              }}
            >
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "1px solid rgb(155 126 172 / 60%)",
                    color: "white",
                    fontSize: "0.95em",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Col>
        </Row>
      ))}
    </>
  );
}

export default Techstack;
