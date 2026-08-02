import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();
  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>Designed and Developed by Sumit Maradi</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} Sumit Maradi</h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="mailto:sumitmaradi85@gmail.com"
                style={{ color: "white" }}
              >
                <MdEmail />
              </a>
            </li>
            <li className="social-icons">
              {/* TODO: replace "#" with your GitHub profile URL */}
              <a
                href="#"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillGithub />
              </a>
            </li>
            <li className="social-icons">
              {/* TODO: replace "#" with your LinkedIn profile URL */}
              <a
                href="#"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
      <Row>
        <Col md="12" className="footer-copywright">
          <p style={{ fontSize: "0.75em", opacity: 0.6, marginTop: "8px" }}>
            Built on the open-source{" "}
            <a
              href="https://github.com/soumyajit4419/Portfolio"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "white" }}
            >
              Portfolio template by Soumyajit4419
            </a>
            .
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
