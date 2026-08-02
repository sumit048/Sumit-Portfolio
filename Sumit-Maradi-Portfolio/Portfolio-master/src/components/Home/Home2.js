import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/sumit.jpg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a Computer Science graduate with strong expertise in
              <i>
                <b className="purple"> Python, Machine Learning, Data Science, </b>
              </i>
              and Generative AI concepts.
              <br />
              <br />
              I have hands-on experience building real-time ML applications
              using
              <i>
                <b className="purple"> Streamlit </b>
              </i>
              and integrating APIs, with strong knowledge of
              <i>
                <b className="purple">
                  {" "}
                  NLP, Transformers, RAG, Deep Learning, and LLM fundamentals
                  {" "}
                </b>
              </i>
              .
              <br />
              <br />
              I'm currently seeking a
              <i>
                <b className="purple"> Data Science </b>
              </i>
              or
              <i>
                <b className="purple"> Generative AI Engineer </b>
              </i>
              role to build scalable, AI-driven solutions.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="Sumit Maradi" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
