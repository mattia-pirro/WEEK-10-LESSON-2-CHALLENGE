import { Container } from "react-bootstrap";

const MyFooter = () => {
  return (
    <>
      <footer className="bg-dark text-light py-3" data-bs-theme="dark">
        <Container className="text-center" style={{ maxWidth: "1200px" }}>
          <p className="m-0">
            <strong>EPICODE</strong> - Copyright 2026
          </p>
        </Container>
      </footer>
    </>
  );
};

export default MyFooter;
