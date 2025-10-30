import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Card, Row, Col } from "react-bootstrap";

const App = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold fs-3">
            My React App
          </Navbar.Brand>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="mt-5 text-center">
        <h1 className="mb-5 text-secondary">Welcome to My First React App</h1>

        {/* Cards in responsive layout */}
        <Row xs={1} md={3} className="g-4">
          <Col>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title className="text-primary">Card 1</Card.Title>
                <Card.Text>
                  This is the first card using React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title className="text-success">Card 2</Card.Title>
                <Card.Text>
                  Cards are reusable components in React.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title className="text-danger">Card 3</Card.Title>
                <Card.Text>
                  You can customize them easily with Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default App;
