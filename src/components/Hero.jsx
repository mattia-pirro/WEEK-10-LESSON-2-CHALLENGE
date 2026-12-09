import { Container } from "react-bootstrap";

const MyHero = () => {
  return (
    <>
      <Container
        className="d-flex flex-column justify-content-center align-items-center gap-2 bg-light text-dark m-0 p-0"
        style={{ height: "20vh", maxWidth: "100%" }}
      >
        <h2 className="m-0">Benvenuti in EpiBooks!</h2>
        <p className="m-0">Il catalogo dei libri fantasy</p>
      </Container>
    </>
  );
};

export default MyHero;
