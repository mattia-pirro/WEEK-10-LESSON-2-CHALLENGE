import { Row, Col, Form } from "react-bootstrap";

const MyForm = ({ search, maxPrice, onSearchChange, onMaxPriceChange }) => {
  return (
    <>
      <Form>
        <Row className="mb-3">
          <Col xs={12} md={6} className="mb-3 mb-md-0">
            <Form.Group controlId="search">
              <Form.Label className="text-dark">Cerca un libro</Form.Label>
              <Form.Control
                type="text"
                placeholder="Titolo..."
                value={search}
                onChange={onSearchChange}
              />
            </Form.Group>
          </Col>
          <Col xs={12} md={6}>
            <Form.Group controlId="maxPrice">
              <Form.Label className="text-dark">Prezzo massimo</Form.Label>
              <Form.Select value={maxPrice} onChange={onMaxPriceChange}>
                <option value="">Tutti</option>
                <option value="10">Fino a 10 €</option>
                <option value="15">Fino a 15 €</option>
                <option value="20">Fino a 20 €</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </Form>
    </>
  );
};

export default MyForm;
