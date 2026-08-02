import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import faceTicket from "../../Assets/Projects/face_ticket.png";
import ensemble from "../../Assets/Projects/ensemble.png";
import studentSystem from "../../Assets/Projects/student_system.png";
import translator from "../../Assets/Projects/translator.png";
import adidasDashboard from "../../Assets/Projects/adidas_dashboard.png";
import netflixDashboard from "../../Assets/Projects/netflix_dashboard.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={faceTicket}
              isBlog={false}
              title="Face-Ticket"
              description="Facial recognition-based exam hall ticket system. Secure authentication using CNN and LBPH algorithms, integrated with OpenCV and TensorFlow for real-time recognition. Prevented impersonation and streamlined the examination entry process."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ensemble}
              isBlog={false}
              title="Automated Model Ensemble Techniques"
              description="Implemented Bagging, Boosting, and Stacking ensemble methods to improve classification accuracy and model robustness. Built a Streamlit interface to compare model performance."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={studentSystem}
              isBlog={false}
              title="Student Marks & Attendance System"
              description="A web-based system to manage student academic records, enabling efficient creation, updating, and management of student data."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={translator}
              isBlog={false}
              title="Language Translator Application"
              description="A web-based language translator built with frontend technologies."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={adidasDashboard}
              isBlog={false}
              title="Adidas Sales Dashboard"
              description="A Power BI dashboard analyzing Adidas sales performance and trends."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={netflixDashboard}
              isBlog={false}
              title="Netflix Movies and TV Shows Dashboard"
              description="A Power BI dashboard exploring the Netflix Movies and TV Shows catalog."
              ghLink="#"
              // TODO: add ghLink / demoLink once your repo for this project is public
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
