import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Nav, Navbar, NavDropdown, Button, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">React-Bootstrap Checkpoint</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#link">Contact</Nav.Link>
            <NavDropdown title="My Work" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Project HTML</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Project CSS
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Project JavaScript</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Project React
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    <Container className="mt-4">
          <h1>Welcome to My Checkpoint Portfolio</h1>
    </Container>
    <Container>
    <Row>
    <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="html.png" />
      <Card.Body>
        <Card.Title>HTML Project</Card.Title>
        <Card.Text>
          I build a website using HTML, showcasing my skills in structuring web content.
          I used semantic elements to enhance accessibility and SEO.
        </Card.Text>
        <Button variant="primary">Check it out</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="css.webp" />
      <Card.Body>
        <Card.Title>CSS Project</Card.Title>
        <Card.Text>
          I created a visually appealing website using CSS, focusing on layout and design.
           I implemented responsive design techniques to ensure compatibility across devices.
      
        </Card.Text>
        <Button variant="primary">Check it out</Button>
      </Card.Body>
    </Card>
    </Col>
    <Col>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="js.jpg" />
      <Card.Body>
        <Card.Title>JavaScript Project</Card.Title>
        <Card.Text>
          I developed a dynamic web application using JavaScript, enhancing user interaction and experience.
          I utilized modern frameworks and libraries to streamline development.
        </Card.Text>
        <Button variant="primary">Check it out</Button>
      </Card.Body>
    </Card>
    </Col>
    </Row>
    </Container>
    </>
  );
}

export default App;
