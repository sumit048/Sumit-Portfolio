import React from "react";
import { Col, Row } from "react-bootstrap";

const tools = ["Git", "Streamlit", "OpenCV", "PyCharm", "Anaconda Navigator"];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col md={10}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          {tools.map((tool) => (
            <span
              key={tool}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: "1px solid rgb(155 126 172 / 60%)",
                color: "white",
                fontSize: "0.95em",
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </Col>
    </Row>
  );
}

export default Toolstack;
