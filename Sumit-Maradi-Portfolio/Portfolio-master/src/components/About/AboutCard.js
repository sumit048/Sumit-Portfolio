import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I'm <span className="purple">Sumit Maradi</span>{" "}
            from <span className="purple">Belgaum, India</span>.
            <br />
            I completed my{" "}
            <span className="purple">
              B.E. in Computer Science and Engineering
            </span>{" "}
            from{" "}
            <span className="purple">
              Hirasugar Institute of Technology, Nidasoshi
            </span>{" "}
            in 2025.
            <br />I recently worked as a{" "}
            <span className="purple">Data Science Intern</span> at{" "}
            <span className="purple">ThirdeyeData Analytics</span>, building
            real-time ML applications.
            <br />
            <br />
            Right now, I'm focused on:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building ML-powered Streamlit applications
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring RAG &amp; LLM based Generative AI
            </li>
            <li className="about-activity">
              <ImPointRight /> Analyzing data with Power BI &amp; Python
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Sumit</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
