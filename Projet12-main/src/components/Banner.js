import { Container, Col, Row } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";

export const Banner = () => {
  return (
    <section className="banner" id="home">
      <Container>
        <Row className="banner-intro">
          <Col>
            <h1>
              <span className="title-line">BIEN</span>
              <span className="title-line">VENUE</span>
            </h1>
            <p>Je suis Zaïneb développeuse Front-End.</p>
            <button
              id="banner-btn"
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Let's connect
              <ArrowRightCircle size={25} />
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
