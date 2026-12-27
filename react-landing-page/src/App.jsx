

import {
  Container,
  Navbar,
  Nav,
  Button,
  Row,
  Col,
  Card
} from 'react-bootstrap';

function App() {
  return (
    <>
      {/* ================= NAVIGATION BAR ================= */}

      <Navbar bg="dark" variant="dark" expand="lg">

        <Container>

          <Navbar.Brand href="#home" className="fw-bold">
            Oluwatobi.dev
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">

            <Nav className="ms-auto">

              <Nav.Link href="#home">Home</Nav.Link>

              <Nav.Link href="#services">Services</Nav.Link>

              <Nav.Link href="#contact">Contact</Nav.Link>

            </Nav>

          </Navbar.Collapse>

        </Container>

      </Navbar>


      <main>

        {/* ================= HERO SECTION ================= */}

        <section id="home" className="bg-body-secondary py-5">

          <Container className="text-center py-5">

            <p className="text-primary fw-bold text-uppercase">
              Welcome to My Portfolio
            </p>

            <h1 className="display-4 fw-bold">
              Building Intelligent Data-Driven Solutions
            </h1>

            <p className="lead text-secondary my-4">

              I am Oluwatobi Ajasa, passionate about using
              Artificial Intelligence, Machine Learning and
              Data Science to solve real-world problems
              and support informed decision-making.

            </p>

            <Button
              variant="primary"
              size="lg"
              href="#services"
            >
              Explore My Expertise
            </Button>

            <Button
              variant="outline-dark"
              size="lg"
              href="#contact"
              className="ms-2"
            >
              Contact Me
            </Button>

          </Container>

        </section>


        {/* ================= SERVICES SECTION ================= */}

        <section id="services" className="bg-light py-5">

          <Container>

            <h2 className="text-center fw-bold mb-3">
              My Areas of Expertise
            </h2>

            <p className="text-center text-secondary mb-5">
              Leveraging technology to develop practical
              and intelligent solutions.
            </p>

            <Row className="g-4">

              {/* ================= CARD ONE ================= */}

              <Col xs={12} md={6} lg={4}>

                <Card className="h-100 shadow-sm border-0">

                  <Card.Body className="p-4">

                    <Card.Title
                      as="h3"
                      className="text-primary fw-bold fs-4"
                    >
                      Computer Vision
                    </Card.Title>

                    <Card.Text className="text-secondary">

                      Developing intelligent systems for
                      object detection, image segmentation,
                      image classification and automated
                      visual inspection.

                    </Card.Text>

                  </Card.Body>

                </Card>

              </Col>


              {/* ================= CARD TWO ================= */}

              <Col xs={12} md={6} lg={4}>

                <Card className="h-100 shadow-sm border-0">

                  <Card.Body className="p-4">

                    <Card.Title
                      as="h3"
                      className="text-primary fw-bold fs-4"
                    >
                      Machine Learning
                    </Card.Title>

                    <Card.Text className="text-secondary">

                      Building predictive models and
                      intelligent algorithms for forecasting,
                      classification, anomaly detection
                      and decision support.

                    </Card.Text>

                  </Card.Body>

                </Card>

              </Col>


              {/* ================= CARD THREE ================= */}

              <Col xs={12} md={6} lg={4}>

                <Card className="h-100 shadow-sm border-0">

                  <Card.Body className="p-4">

                    <Card.Title
                      as="h3"
                      className="text-primary fw-bold fs-4"
                    >
                      Data Analysis
                    </Card.Title>

                    <Card.Text className="text-secondary">

                      Transforming complex datasets into
                      meaningful insights through statistical
                      analysis, data visualisation and
                      interactive dashboards.

                    </Card.Text>

                  </Card.Body>

                </Card>

              </Col>

            </Row>

          </Container>

        </section>

      </main>


      {/* ================= FOOTER SECTION ================= */}

      <footer
        id="contact"
        className="bg-dark text-white text-center py-4"
      >

        <Container>

          <h4 className="fw-bold">
            Oluwatobi Ajasa
          </h4>

          <p className="text-white-50">
            Artificial Intelligence | Machine Learning | Data Science
          </p>

          <hr className="border-secondary" />

          <p className="mb-1">

            &copy; {new Date().getFullYear()} Oluwatobi Ajasa.
            All rights reserved.

          </p>

          <p className="text-white-50 mb-0">
            Designed with React and Bootstrap
          </p>

        </Container>

      </footer>

    </>
  );
}

export default App;
