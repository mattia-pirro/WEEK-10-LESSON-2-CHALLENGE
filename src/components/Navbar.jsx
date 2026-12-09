import { Container, Nav, Navbar } from "react-bootstrap";

const MyNavbar = () => {
  return (
    <>
      <header className="sticky-top">
        <Navbar expand="lg" className="bg-dark text-light" data-bs-theme="dark">
          <Container style={{ maxWidth: "1200px" }}>
            <Navbar.Brand href="index.html">EpiBooks</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Home</Nav.Link>
                <Nav.Link href="#">About</Nav.Link>
                <Nav.Link href="#">Browse</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </>
  );
};

export default MyNavbar;
